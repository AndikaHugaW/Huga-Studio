"use client";

import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";

// Quote text lives in the dictionary (testimonials.quotes); people pair up by index.
// Each client has approved their quote: ask them again before changing its meaning.
const clients = [
  { name: "Tauchid Ismail", company: "Honda Pekalongan" },
  { name: "Samuel Karunia", company: "Chery Salatiga" },
  { name: "Ari Cahyo", company: "KIA Masati Semarang" },
  { name: "Jamaluddin Kamal", company: "ISLAMY" },
  { name: "Deva Ajikusuma", company: "Nestlé Indonesia" },
  { name: "Kevin", company: "AERUN" },
];

/** One client speaks at a time, as large as the screen allows. The names below choose who. */
export default function TestimonialsSection() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);

  return (
    <section
      aria-label={t.testimonials.label}
      className="relative bg-[#0b0c14] text-white font-nippo px-6 md:px-12 lg:px-24 py-20 md:py-28"
    >
      <div className="mx-auto flex max-w-[1800px] flex-col lg:min-h-[calc(100svh-14rem)]">
        <h2 className="text-lg md:text-xl">{t.testimonials.heading}</h2>

        {/* Every quote sits in the same cell, so the section keeps the height of the longest one */}
        <div className="my-14 md:my-20 grid flex-1 items-center" aria-live="polite">
          {clients.map(({ name, company }, i) => {
            const active = i === current;
            return (
              <figure
                key={name}
                className={`[grid-area:1/1] transition-[opacity,visibility] motion-reduce:transition-none ${active ? "visible opacity-100 duration-0" : "invisible opacity-0 duration-200"}`}
              >
                <blockquote className="text-[clamp(1.9rem,5vw,6rem)] font-medium leading-[1.08] tracking-[-0.025em] [text-wrap:balance]">
                  {`“${t.testimonials.quotes[i]}”`.split(" ").map((word, n) => (
                    <span
                      key={n}
                      className={`transition-opacity motion-reduce:transition-none ${active ? "opacity-100 duration-500" : "opacity-10 duration-0"}`}
                      style={{ transitionDelay: active ? `${n * 35}ms` : "200ms" }}
                    >
                      {word}{" "}
                    </span>
                  ))}
                </blockquote>
                <figcaption className="sr-only">
                  {name}, {company}
                </figcaption>
              </figure>
            );
          })}
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-3 md:gap-x-6 lg:grid-cols-6">
          {clients.map(({ name, company }, i) => {
            const active = i === current;
            return (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCurrent(i)}
                  className={`relative h-full w-full border-t border-white/25 pt-4 pb-5 text-left transition-colors duration-300 outline-none before:absolute before:inset-x-0 before:-top-px before:h-[3px] before:origin-left before:bg-white before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:before:transition-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b0c14] ${active ? "before:scale-x-100" : "text-white/65 hover:text-white before:scale-x-0"}`}
                >
                  <span className="block text-base md:text-lg leading-tight">{name}</span>
                  <span className="mt-1 block font-satoshi text-sm md:text-base">{company}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
