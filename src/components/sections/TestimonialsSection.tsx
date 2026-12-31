"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import HugaWord from "@/components/ui/HugaWord";
import { findProject, projectHref } from "@/constants/allProjects";
import { setWord } from "@/lib/hugaLetters";

// The quotes live in the dictionary (testimonials.quotes) and pair up by index.
// Each client has approved their quote: ask them again before changing its meaning.
const CLIENTS = [
  { name: "Tauchid Ismail", company: "Honda Pekalongan", project: "honda-pekalongan" },
  { name: "Samuel Karunia", company: "Chery Salatiga", project: "chery-salatiga-web" },
  { name: "Ari Cahyo", company: "KIA Masati Semarang", project: "kia-semarang-web" },
  { name: "Jamaluddin Kamal", company: "ISLAMY", project: "islamy-academy-ai" },
  { name: "Deva Ajikusuma", company: "Nestlé Indonesia", project: "symbiox-web" },
  { name: "Kevin", company: "AERUN", project: "aerun-web" },
];

// Space between the words of the title, in the units its letters are drawn in
const WORD_GAP = 190;

/** Everything the clients said, set as one page of text. Each speaker's name fills the indent of their paragraph. */
export default function TestimonialsSection() {
  const { t } = useLanguage();
  const words = t.testimonials.heading.split(" ");
  const widths = words.map((word) => setWord(word).width);
  const longest = Math.max(...widths);
  const line = widths.reduce((sum, width) => sum + width, WORD_GAP * (words.length - 1));

  // The quote crossing the middle of the screen is lit. Before that, all of them are
  const [speaking, setSpeaking] = useState<number | null>(null);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const quotes = Array.from(list.current!.children);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setSpeaking(quotes.indexOf(entry.target))),
      { rootMargin: "-45% 0px -55% 0px" }
    );
    quotes.forEach((quote) => observer.observe(quote));
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label={t.testimonials.label} className="relative bg-[#0b0c14] text-white py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
        {/* The footer's HUGA STUDIO letters: one line from margin to margin, a line per word on phones */}
        <h2>
          <span className="sr-only">{t.testimonials.heading}</span>
          <span className="flex flex-col gap-y-3 md:flex-row md:justify-between">
            {words.map((word, i) => (
              <HugaWord
                key={word}
                text={word}
                className="w-[var(--stacked)] md:w-[var(--inline)]"
                style={{ "--stacked": `${(widths[i] / longest) * 100}%`, "--inline": `${(widths[i] / line) * 100}%` } as React.CSSProperties}
              />
            ))}
          </span>
        </h2>

        <div ref={list} className="mt-16 md:mt-24 lg:mt-28 space-y-10 md:space-y-14 lg:space-y-[4.25vw] min-[1800px]:space-y-[4.75rem]">
          {CLIENTS.map(({ name, company, project: slug }, i) => {
            const project = findProject(slug)!;
            return (
              <figure
                key={name}
                className={`relative font-satoshi transition-colors duration-500 focus-within:text-white motion-reduce:text-white motion-reduce:transition-none ${speaking === null || speaking === i ? "text-white" : "text-white/50"}`}
              >
                {/* On phones the indent is too narrow for a name, so it gets its own line */}
                <figcaption className="mb-2 md:mb-0 md:absolute md:left-0 md:top-[0.4vw] text-base md:leading-[1.2] xl:text-xl xl:leading-[1.2]">
                  <Link
                    href={projectHref(project)}
                    className="group relative inline-block after:absolute after:inset-x-0 after:-inset-y-2.5 outline-none focus-visible:ring-[3px] focus-visible:ring-[#0066ff] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b0c14]"
                  >
                    <span className="md:block">{name}<span className="md:sr-only">, </span></span>
                    <span className="md:block underline decoration-1 underline-offset-4 group-hover:decoration-2">{company}</span>
                    <span className="sr-only">. {t.testimonials.viewProject.replace("{project}", project.title)}</span>
                  </Link>
                </figcaption>
                {/* The opening mark hangs outside the text; the word joiner keeps "AI-based" on one line */}
                <blockquote className="-indent-[0.42em] md:indent-[calc(33.333%-0.42em)] font-bold text-[clamp(1.5rem,8vw,2.25rem)] md:text-[4.9vw] lg:text-[min(3.9vw,4.375rem)] leading-[1.1] md:leading-[1.1] lg:leading-[1.1] tracking-[-0.035em] [text-wrap:pretty]">
                  “{t.testimonials.quotes[i].replace(/-/g, "-\u2060")}”
                </blockquote>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
