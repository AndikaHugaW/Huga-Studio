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
      className="relative shrink-0 lg:absolute lg:bottom-0 lg:left-[calc(38%-30px)]
        w-[120vw] sm:w-[80vw] h-[65vh] sm:h-[70vh] md:h-[75vh] lg:w-[min(580px,42vw)] lg:h-[82vh]
        z-20 pointer-events-none"
    >
      <Image
        src="/images/hero/huga-portrait.webp"
        alt={alt}
        fill
        priority
        quality={85}
        sizes="(max-width: 639px) 120vw, (max-width: 1023px) 80vw, 580px"
        className="object-contain object-bottom"
        style={{
          filter: "drop-shadow(0 25px 50px rgba(16,20,110,0.4))",
        }}
      />
    </m.div>
  );
}
