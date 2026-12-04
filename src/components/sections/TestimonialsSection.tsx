"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// Quote text lives in the dictionary (testimonials.quotes); people pair up by index
const testimonials = [
  { name: "Sarah Johnson", role: "CEO, TechStart" },
  { name: "Michael Chen", role: "Founder, CloudSync" },
  { name: "Emily Davis", role: "Product Manager" },
  { name: "David Wilson", role: "CTO, FinanceApp" },
  { name: "Lisa Thompson", role: "Marketing Director" },
  { name: "Robert Martinez", role: "Business Owner" },
  { name: "Amanda Lee", role: "Startup Founder" },
  { name: "James Brown", role: "Agency Director" },
  { name: "Sophie Williams", role: "SEO Specialist" },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reduced = useReducedMotion() ?? false;
  const show = reduced || isInView;
  const { t } = useLanguage();

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = testimonials.length;
  const current = testimonials[index];

  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setIndex((i) => (i + dir + total) % total);
  };

  const offset = reduced ? 0 : 24;

  return (
    <section
      ref={ref}
      aria-roledescription="carousel"
      aria-label={t.testimonials.label}
      className="relative bg-[#f7f7f7] text-neutral-900 font-nippo px-6 md:px-12 lg:px-40 py-24 md:py-28"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Label + divider */}
        <motion.div
          initial={false}
          animate={{ opacity: show ? 1 : 0, y: show ? 0 : 10 }}
          transition={{ duration: reduced ? 0 : 0.6, ease: EASE_OUT }}
          className="border-b border-neutral-200 px-4 pb-4"
        >
          <h2 className="text-base text-neutral-600">{t.testimonials.heading}</h2>
        </motion.div>

        {/* Quote */}
        <div className="px-4 md:px-8 pt-20 md:pt-28" aria-live="polite">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.figure
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * offset }}
              animate={{ opacity: show ? 1 : 0, x: 0 }}
              exit={{ opacity: 0, x: -direction * offset }}
              transition={{ duration: reduced ? 0 : 0.5, ease: EASE_OUT }}
              className="min-h-[220px] md:min-h-[240px]"
            >
              <blockquote className="text-2xl md:text-[2.5rem] leading-[1.5] tracking-[-0.02em] text-neutral-900 max-w-[38em]">
                &quot;{t.testimonials.quotes[index]}&quot;
              </blockquote>
              <figcaption className="mt-10 md:mt-14">
                <span className="block text-lg text-neutral-900">{current.name}</span>
                <span className="block text-sm text-neutral-500 mt-1">{current.role}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-end gap-4 mt-8 md:mt-10">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.testimonials.prev}
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-neutral-900 text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.testimonials.next}
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-neutral-900 text-white transition-colors duration-300 hover:bg-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
