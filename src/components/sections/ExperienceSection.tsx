"use client";

import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { blueGrid } from "@/components/ui/blueGrid";
import { letter } from "@/lib/hugaLetters";

// Copy lives in the dictionary (experience.items); these pair up by index.
// No months: still going on.
const JOBS: { months?: number; logo?: string; stack?: string[] }[] = [
  { months: 12, logo: "honda", stack: ["Next.js", "Supabase", "Figma"] },
  { months: 12, logo: "kia" },
  { months: 12, logo: "chery" },
  { months: 6, stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "REST API"] },
  { months: 3, stack: ["Figma", "Wireframing", "Prototyping", "Component Library", "User Research"] },
  { stack: ["Illustrator", "Figma", "Brand Guidelines", "Logo Design", "Typography"] },
];

const GUTTER = "px-6 md:px-12 lg:px-24";
const PANEL = blueGrid("linear-gradient(#4654f3, #4760f6)");

// Space between the title's letters, in the units the letters are drawn in
const LETTER_GAP = 48;

/** One lit square per month, out of a year. Ongoing work fades out instead of ending. */
function Months({ months, open }: { months?: number; open: boolean }) {
  return (
    <span aria-hidden="true" className="grid grid-cols-12 gap-1 sm:max-w-md lg:max-w-none">
      {Array.from({ length: 12 }, (_, n) => {
        const lit = months === undefined || n < months;
        return (
          <span
            key={n}
            className={`relative aspect-square transition-colors duration-500 ${open ? "bg-white/15" : "bg-neutral-100"}`}
          >
            {lit && (
              <span
                className={`absolute inset-0 transition-colors duration-300 motion-reduce:transition-none ${open ? "bg-white" : "bg-neutral-900"}`}
                style={{ transitionDelay: open ? `${n * 35}ms` : "0ms", opacity: months === undefined ? 1 - n / 12 : 1 }}
              />
            )}
          </span>
        );
      })}
    </span>
  );
}

export default function ExperienceSection() {
  const { t } = useLanguage();
  const words = t.experience.title.toUpperCase().split(" ").map((word) => {
    let width = -LETTER_GAP;
    const letters = [...word].map((char) => {
      const x = width + LETTER_GAP;
      const { width: own, d } = letter(char);
      width = x + own;
      return { x, d };
    });
    return { letters, width };
  });
  const longest = Math.max(...words.map(({ width }) => width));
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="relative bg-white pt-28 md:pt-40 pb-28 md:pb-40 text-neutral-900">
      <div className={`mx-auto max-w-[1800px] ${GUTTER}`}>
        <div className="mb-12 md:mb-16 xl:mb-20 grid lg:grid-cols-12 lg:gap-x-8 gap-y-[min(2.2vw,2.5rem)]">
          {/* The footer's HUGA STUDIO letters. The long word runs margin to margin, the other keeps its scale */}
          <h2 className="contents">
            <span className="sr-only">{t.experience.title}</span>
            {words.map(({ letters, width }, row) => (
              <svg
                key={row}
                aria-hidden="true"
                viewBox={`0 0 ${width} 430`}
                className={`col-span-full col-start-1 fill-current ${row ? "row-start-2" : "row-start-1"}`}
                style={{ width: `${(width / longest) * 100}%` }}
              >
                {letters.map(({ x, d }) => (
                  <path key={x} transform={`translate(${x})`} d={d} fillRule="evenodd" />
                ))}
              </svg>
            ))}
          </h2>
          {/* From xl the copy moves into the space beside the short word, as tall as its letters */}
          <div
            className={`contents xl:flex xl:col-start-8 xl:col-span-5 xl:flex-col xl:justify-between ${words[0].width < longest ? "xl:row-start-1" : "xl:row-start-2"}`}
          >
            <p className="col-span-full lg:col-span-7 mt-6 md:mt-8 xl:-mt-[0.3em] max-w-[36ch] xl:max-w-none font-satoshi text-[1.25rem] md:text-[1.5rem] xl:text-[clamp(1.25rem,1.5vw,1.75rem)] leading-[1.3] tracking-[-0.01em] [text-wrap:pretty]">
              {t.experience.intro}
            </p>
            <p className="col-span-full lg:col-span-5 mt-4 lg:mt-0 lg:self-end xl:self-start flex items-center gap-3 font-satoshi text-base leading-none text-neutral-600">
              <span aria-hidden="true" className="size-4 bg-neutral-900" />
              {t.experience.legend}
            </p>
          </div>
        </div>
      </div>

      <ul className="border-b border-neutral-200">
        {t.experience.items.map((job, i) => {
          const { months, logo, stack } = JOBS[i];
          const open = openIndex === i;
          return (
            <li key={job.company} className="relative border-t border-neutral-200">
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 -top-px bottom-0 transition-opacity duration-500 motion-reduce:transition-none ${open ? "opacity-100" : "opacity-0"}`}
                style={{ backgroundColor: "#4654f3", ...PANEL }}
              />
              <div className={`relative mx-auto max-w-[1800px] transition-colors duration-500 ${open ? "text-white" : ""}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`job-${i}`}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className={`group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-7 md:py-9 text-left lg:grid-cols-12 lg:gap-x-8 outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#0066ff] ${open ? "focus-visible:ring-white" : ""} ${GUTTER}`}
                  >
                    <span
                      className={`col-span-2 font-nippo font-medium text-[clamp(1.85rem,3.7vw,4rem)] leading-none tracking-[-0.02em] transition-colors duration-300 lg:col-span-5 ${open ? "" : "group-hover:text-[#0066ff]"}`}
                    >
                      {job.company}
                    </span>
                    <span className="font-satoshi text-base leading-snug lg:col-span-2">{job.role}</span>
                    <span className="font-satoshi text-base whitespace-nowrap lg:order-last lg:col-span-1 lg:justify-self-end">{job.period}</span>
                    <span className="col-span-2 lg:col-span-4">
                      <Months months={months} open={open} />
                    </span>
                  </button>
                </h3>

                {/* Always in the page, so it can be searched and indexed; the row's height does the hiding */}
                <div
                  id={`job-${i}`}
                  className={`grid transition-[grid-template-rows,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className={`grid gap-8 pt-4 pb-12 md:pt-10 md:pb-16 lg:grid-cols-12 lg:gap-x-8 ${GUTTER}`}>
                      <div className="lg:col-span-5">
                        {logo && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={`/images/companies/${logo}.webp`}
                            alt=""
                            loading="lazy"
                            className="h-20 w-40 object-contain object-left brightness-0 invert md:h-28 md:w-52"
                          />
                        )}
                      </div>
                      <div className="lg:col-span-7">
                        <p className="font-satoshi text-xl md:text-2xl leading-[1.45] max-w-[46ch] [text-wrap:balance]">{job.description}</p>
                        {stack && <p className="mt-6 font-satoshi text-base leading-relaxed">{stack.join(", ")}</p>}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
