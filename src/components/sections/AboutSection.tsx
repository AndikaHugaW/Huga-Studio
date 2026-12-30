"use client";

import { useRef } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projectShimmerBlur } from "@/lib/image-placeholder";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { mark } from "@/components/sections/PlanDrawing";

const EASE = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// Copy lives in the dictionary (about.services); images pair up by index
const SERVICE_IMAGES = [
  "/images/projects/hypebeast-app-v2.webp",
  "/images/projects/hypebeast-web-v2.webp",
  "/images/projects/luxe-cafe-app.webp",
  "/images/projects/vivet-v2.webp",
];

type Service = { title: string; tags: string; image: string };

/* A single line that slides up from behind a mask. */
function MaskedLine({
  children,
  show,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  show: boolean;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <span className={`block overflow-hidden pb-[0.1em] -mb-[0.1em] ${className}`}>
      <m.span
        className="block will-change-transform"
        initial={false}
        animate={show ? { y: "0%" } : { y: "110%" }}
        transition={reduced ? { duration: 0 } : { duration: 0.8, ease: EASE_OUT, delay }}
      >
        {children}
      </m.span>
    </span>
  );
}

/* Small "+" marker sitting on a grid line intersection. */
function Cross({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-20 hidden md:block h-3 w-3 -translate-x-1/2 -translate-y-1/2 ${className}`}
    >
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-neutral-900" />
      <span className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-neutral-900" />
    </span>
  );
}

function ServiceRow({
  service,
  index,
  reduced,
}: {
  service: Service;
  index: number;
  reduced: boolean;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const show = reduced || inView;
  const imageLeft = index % 2 === 0;

  // Image opens from the centre line outward, after the text has revealed.
  const hiddenClip = imageLeft ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)";
  const imageDelay = 0.45;

  return (
    <div ref={ref} className="relative">
      {/* Top divider draws from the centre */}
      <m.div
        aria-hidden
        className="absolute left-0 right-0 top-0 h-px bg-neutral-200 origin-center"
        initial={false}
        animate={{ scaleX: show ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 1.2, ease: EASE }}
      />
      <Cross className="left-1/2 top-0" />

      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* IMAGE */}
        <div
          className={`relative aspect-[4/3] md:aspect-[3/2] overflow-hidden bg-neutral-100 ${
            imageLeft ? "md:order-1" : "md:order-2"
          }`}
        >
          <m.div
            className="absolute inset-0 will-change-[clip-path]"
            initial={false}
            animate={{ clipPath: show ? "inset(0% 0% 0% 0%)" : hiddenClip }}
            transition={{ duration: reduced ? 0 : 1.3, ease: EASE, delay: reduced ? 0 : imageDelay }}
          >
            <m.div
              className="absolute inset-0"
              initial={false}
              animate={{ scale: show ? 1 : 1.25 }}
              transition={{ duration: reduced ? 0 : 1.8, ease: EASE_OUT, delay: reduced ? 0 : imageDelay }}
            >
              <Image
                src={service.image}
                alt={`${service.title} ${t.about.workAlt}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={85}
                placeholder="blur"
                blurDataURL={projectShimmerBlur}
              />
            </m.div>
          </m.div>
        </div>

        {/* TEXT */}
        <div
          className={`relative flex flex-col justify-between gap-10 px-6 py-6 md:px-6 md:py-8 min-h-[180px] ${
            imageLeft ? "md:order-2 md:items-start md:text-left" : "md:order-1 md:items-end md:text-right"
          }`}
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-1 text-base text-neutral-900"
          >
            <MaskedLine show={show} delay={reduced ? 0 : 0.1}>
              <span className="inline-flex items-center gap-1">
                {t.about.view}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </span>
            </MaskedLine>
          </a>

          <div>
            <MaskedLine show={show} delay={reduced ? 0 : 0.15} className="text-lg text-neutral-900 tracking-tight">
              {service.title}
            </MaskedLine>
            <MaskedLine show={show} delay={reduced ? 0 : 0.22} className="text-lg text-neutral-400 tracking-tight">
              {service.tags}
            </MaskedLine>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const { t } = useLanguage();
  const services: Service[] = t.about.services.map((s, i) => ({ ...s, image: SERVICE_IMAGES[i] }));
  const reduced = useReducedMotion() ?? false;
  const introRef = useRef<HTMLDivElement>(null);
  const show = useInView(introRef, { once: true, amount: 0.3 });

  return (
    <section id="about" className="relative bg-white text-neutral-900 font-nippo">
      {/* One centred statement: a tight, medium grotesk instead of the site's display face */}
      <div
        ref={introRef}
        className="px-4 pb-24 pt-32 text-center font-sf-pro-medium text-neutral-800 md:pb-[10vw] md:pt-[max(9rem,11vw)]"
      >
        <h2 className="whitespace-nowrap text-[6.4vw] leading-[1.08] tracking-[-0.035em] md:text-[min(4.8vw,6rem)]">
          {t.about.statement.map((line, i) => (
            <MaskedLine key={line} show={show} delay={i * 0.08}>
              {i === 0 && (
                <>
                  <span className="sr-only">Huga Studio®</span>
                  <span aria-hidden>
                    {/* The mark stands in for the H. Its corners are pointed, so it overshoots the cap
                        height (0.705em) a little at both ends to look as tall as the letters */}
                    <svg viewBox="0 0 600 650" fill="currentColor" className="mr-[0.05em] inline h-[0.82em] w-auto align-[-0.055em]">
                      <path d={mark(0, 0, 1)} />
                    </svg>
                    uga Studio
                    <span className="relative -top-[0.28em] text-[0.72em]">®</span>
                  </span>{" "}
                </>
              )}
              {line}
            </MaskedLine>
          ))}
        </h2>
      </div>

      {/* ══════════════════════════════════════════════
          SERVICE ROWS (alternating image / text)
          ══════════════════════════════════════════════ */}
      <div className="relative">
        {/* Centre vertical guide line */}
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 hidden md:block w-px bg-neutral-200 z-10" />

        {services.map((service, i) => (
          <ServiceRow key={service.image} service={service} index={i} reduced={reduced} />
        ))}

        {/* Closing divider + marker */}
        <div className="relative h-24 md:h-40 border-t border-neutral-200">
          <Cross className="left-1/2 top-0" />
        </div>
      </div>
    </section>
  );
}
