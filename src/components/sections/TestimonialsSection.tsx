"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { blueGrid } from "@/components/ui/blueGrid";
import HugaWord from "@/components/ui/HugaWord";
import { findProject, projectHref } from "@/constants/allProjects";
import { setWord } from "@/lib/hugaLetters";

interface Client {
  name: string;
  company: string;
  /** Company name as the tabs show it */
  short: string;
  /** Project slug, for its title and link */
  project: string;
  /** Flat screenshot, no device mockup. Missing: the project's name in the HUGA STUDIO letters stands in */
  image?: { src: string; width: number; height: number };
  /** Where the screenshot starts and where it stops to show the key phrase, in % like object-position */
  startX?: number;
  startY?: number;
  focusX?: number;
  focusY?: number;
  /** Size of the screenshot, 1 being just enough to cover its frame */
  zoom?: number;
}

const screen = (name: string, height: number) => ({ src: `/images/projects/${name}-screen.webp`, width: 2240, height });

// quote, keyPhrase and alt live in the dictionary (testimonials.items) and pair up by index.
// Each client has approved their quote: ask them again before changing its meaning.
const CLIENTS: Client[] = [
  {
    name: "Tauchid Ismail",
    company: "Honda Pekalongan",
    short: "Honda",
    project: "honda-pekalongan",
    image: screen("honda-collection", 1327),
    startX: 100,
    startY: 0,
    focusX: 0,
    focusY: 100,
    zoom: 1.05,
  },
  {
    name: "Samuel Karunia",
    company: "Chery Salatiga",
    short: "Chery",
    project: "chery-salatiga-web",
    image: screen("chery-salatiga", 1019),
    startX: 100,
    startY: 100,
    focusX: 30,
    focusY: 0,
    zoom: 1,
  },
  {
    name: "Ari Cahyo",
    company: "KIA Masati Semarang",
    short: "KIA",
    project: "kia-semarang-web",
    image: screen("kia-semarang", 1325),
    startX: 0,
    startY: 0,
    focusX: 0,
    focusY: 100,
    zoom: 1,
  },
  {
    name: "Jamaluddin Kamal",
    company: "ISLAMY",
    short: "ISLAMY",
    project: "islamy-academy-ai",
    image: screen("islamy", 1694),
    startX: 0,
    startY: 0,
    focusX: 100,
    focusY: 22,
    zoom: 1.55,
  },
  // TODO asset: flat screenshot of the SYMBIOX website
  { name: "Deva Ajikusuma", company: "Nestlé Indonesia", short: "Nestlé", project: "symbiox-web" },
  {
    name: "Kevin",
    company: "AERUN",
    short: "AERUN",
    project: "aerun-web",
    image: screen("aerun", 1182),
    startX: 100,
    startY: 0,
    focusX: 0,
    focusY: 100,
    zoom: 1,
  },
];

const FOCUS =
  "outline-none focus-visible:ring-[3px] focus-visible:ring-[#0066ff] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b0c14]";

const GUTTER = "px-6 md:px-12 lg:px-24";

/** object-position as a transform, so that moving it costs no layout or paint. */
const position = (x = 50, y = 50) => `translate(calc(${x} * (1cqw - 1%)), calc(${y} * (1cqh - 1%)))`;

const TRACKING = -0.035;

/** The key phrase, set so its ink runs exactly from margin to margin: on one line, or a line per part on phones. */
function KeyPhrase({ parts, opens }: { parts: string[]; opens: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const line = parts.join(" ");
  // From md on the opening quote mark hangs in the margin, on phones it belongs to the line
  const texts = [line, ...parts.map((part, i) => (opens && !i ? `“${part}` : part))];
  const key = texts.join("|");
  // Per text, in em: the width of its ink and the blank before its first letter
  const [measured, setMeasured] = useState<{ key: string; ink: [width: number, blank: number][] }>();

  useEffect(() => {
    let stale = false;
    const font = `400 100px ${getComputedStyle(ref.current!).fontFamily}`;
    const measure = () => {
      const pen = document.createElement("canvas").getContext("2d");
      if (stale || !pen) return;
      pen.font = font;
      const ink = key.split("|").map((text): [number, number] => {
        const { actualBoundingBoxLeft: left, actualBoundingBoxRight: right } = pen.measureText(text);
        return [(left + right) / 100 + TRACKING * (text.length - 1), -left / 100];
      });
      setMeasured({ key, ink });
    };
    document.fonts.load(font).then(measure, measure);
    return () => {
      stale = true;
    };
  }, [key]);

  const ink = measured?.key === key ? measured.ink : texts.map((text): [number, number] => [text.length * 0.56, 0]);
  const size = (i: number) => `calc(100cqw / ${ink[i][0].toFixed(4)})`;
  const shift = (i: number) => `${-ink[i][1].toFixed(4)}em`;

  return (
    <span
      ref={ref}
      className="block whitespace-nowrap leading-[0.92] md:text-[length:var(--size)] md:-indent-[var(--blank)]"
      style={{ letterSpacing: `${TRACKING}em`, "--size": size(0), "--blank": `${ink[0][1].toFixed(4)}em` } as React.CSSProperties}
    >
      {parts.map((part, i) => (
        <span
          key={i}
          className="relative block max-md:text-[length:var(--part)] max-md:left-[var(--shift)] md:inline"
          style={{ letterSpacing: `${TRACKING}em`, "--part": size(i + 1), "--shift": shift(i + 1) } as React.CSSProperties}
        >
          {opens && i === 0 && <span className="md:absolute md:right-full">“</span>}
          {part}
          {i < parts.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}

/** Each quote is set like a poster: the words that name the work fill the page, above the work itself. */
export default function TestimonialsSection() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const step = (by: number) => setCurrent((i) => (i + by + CLIENTS.length) % CLIENTS.length);

  const onTabKey = (event: React.KeyboardEvent) => {
    const last = CLIENTS.length - 1;
    const to = { ArrowRight: (current + 1) % (last + 1), ArrowLeft: (current + last) % (last + 1), Home: 0, End: last }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    setCurrent(to);
    tabs.current[to]?.focus();
  };

  return (
    <section aria-label={t.testimonials.label} className="relative overflow-hidden bg-[#0b0c14] text-white py-20 lg:py-24">
      <div className={`mx-auto max-w-[1800px] ${GUTTER} flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between`}>
        <h2>
          <span className="sr-only">{t.testimonials.heading}</span>
          {/* One scale for every word, in the footer's HUGA STUDIO letters */}
          <span className="flex flex-wrap gap-x-[0.55em] gap-y-[0.35em] text-[1.6rem] md:text-[2rem]">
            {t.testimonials.heading.split(" ").map((word) => (
              <HugaWord key={word} text={word} className="h-[1em]" style={{ width: `${setWord(word).width / 430}em` }} />
            ))}
          </span>
        </h2>
        <div
          role="tablist"
          aria-label={t.testimonials.label}
          onKeyDown={onTabKey}
          className="hidden justify-between gap-x-8 md:flex xl:gap-x-9"
        >
          {CLIENTS.map(({ short }, i) => {
            const active = i === current;
            return (
              <button
                key={short}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`testimonial-tab-${i}`}
                aria-selected={active}
                aria-controls={`testimonial-${i}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setCurrent(i)}
                className={`min-h-11 font-satoshi text-lg underline-offset-8 decoration-2 transition-colors duration-200 ${FOCUS} ${active ? "underline" : "text-white/65 hover:text-white"}`}
              >
                {short}
              </button>
            );
          })}
        </div>
      </div>

      {/* Every client sits in the same cell, so the section keeps the height of the longest quote */}
      <div
        className="mt-10 grid"
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 48 && Math.abs(dx) > 2 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
        }}
      >
        {CLIENTS.map((client, i) => {
          const { quote, keyPhrase, alt } = t.testimonials.items[i];
          const active = i === current;
          const project = findProject(client.project)!;
          const phrase = keyPhrase.join(" ");
          const [before, rest] = quote.split(phrase);
          // The mark right after the phrase stays with it
          const mark = /^[.,]?/.exec(rest)![0];
          const after = rest.slice(mark.length).trim();
          const parts = keyPhrase.map((part, n) => (n === keyPhrase.length - 1 ? `${part}${mark}${after ? "" : "”"}` : part));
          const small = "font-nippo text-[1.5rem] md:text-[clamp(1.75rem,2.15vw,2.5rem)] leading-[1.2] tracking-[-0.015em]";
          return (
            <div
              key={client.name}
              role="tabpanel"
              id={`testimonial-${i}`}
              aria-labelledby={`testimonial-tab-${i}`}
              aria-hidden={!active}
              className={`[grid-area:1/1] mx-auto grid w-full min-w-0 max-w-[1800px] content-start lg:grid-cols-12 lg:gap-x-8 lg:grid-rows-[1fr_auto_auto_auto] lg:content-stretch ${GUTTER} ${active ? "z-10" : "pointer-events-none"}`}
            >
              {/* Out to the screen's edge. The last client stays underneath until the new one has faded in over it */}
              <div
                className={`relative -mx-6 md:-mx-12 h-[15.5rem] md:h-[27rem] lg:col-span-7 lg:col-start-1 lg:row-start-3 lg:row-span-2 lg:mr-0 lg:ml-[calc(-1*max(6rem,50vw-804px))] lg:h-[max(46svh,25rem)] overflow-hidden [container-type:size] motion-reduce:transition-none ${active ? "visible opacity-100 transition-opacity duration-200" : "invisible opacity-0 transition-[opacity,visibility] duration-0 delay-200"}`}
              >
                {client.image ? (
                  <Image
                    src={client.image.src}
                    width={client.image.width}
                    height={client.image.height}
                    alt={alt}
                    loading="lazy"
                    sizes="(min-width: 1024px) 75vw, 125vw"
                    className={`h-auto max-w-none ease-out motion-reduce:transition-none ${active ? "transition-transform duration-[600ms]" : "transition-transform duration-0 delay-200"}`}
                    style={{
                      width: `calc(${client.zoom} * max(100cqw, 100cqh * ${client.image.width / client.image.height}))`,
                      transform: active ? position(client.focusX, client.focusY) : position(client.startX, client.startY),
                    }}
                  />
                ) : (
                  <div className="flex h-full items-end bg-[#4654f3] p-6 md:p-12 lg:pl-24" style={blueGrid()}>
                    <HugaWord text={project.title.split(" ")[0]} className="w-full" />
                  </div>
                )}
              </div>

              <figure
                className={`max-lg:mt-8 lg:contents transition-[opacity,visibility] motion-reduce:transition-none ${active ? "visible opacity-100 duration-200 delay-100" : "invisible opacity-0 duration-100"}`}
              >
                <blockquote className="lg:contents">
                  <p className="lg:contents">
                    <span className={`block lg:col-span-10 lg:row-start-1 lg:self-end ${small} [text-wrap:balance]`}>
                      {before && (
                        <span className="relative block pb-2 lg:pb-3">
                          <span className="md:absolute md:right-full">“</span>
                          {before}
                        </span>
                      )}
                    </span>
                    <span className="block font-nippo [container-type:inline-size] lg:col-span-full lg:row-start-2 lg:pb-10">
                      <KeyPhrase parts={parts} opens={!before} />
                    </span>
                    {after && (
                      <span className={`mt-4 block lg:-mt-[0.2em] lg:col-span-5 lg:col-start-8 lg:row-start-3 ${small} [text-wrap:pretty]`}>
                        {after}”
                      </span>
                    )}
                  </p>
                </blockquote>
                <figcaption className="mt-7 font-satoshi lg:col-span-5 lg:col-start-8 lg:row-start-4 lg:self-end">
                  <span className="block text-xl leading-tight">{client.name}</span>
                  <span className="mt-1 block text-base text-white/75">{client.company}</span>
                  <Link
                    href={projectHref(project)}
                    prefetch={active}
                    className={`mt-2 inline-flex min-h-11 items-center text-base underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white lg:-mb-3 ${FOCUS}`}
                  >
                    {t.testimonials.viewProject.replace("{project}", project.title)}
                  </Link>
                </figcaption>
              </figure>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-between gap-2 px-6 font-satoshi text-base md:hidden">
        {[-1, 1].map((by) => (
          <button
            key={by}
            type="button"
            onClick={() => step(by)}
            className={`min-h-12 border border-white/40 px-4 active:bg-white active:text-[#0b0c14] ${by > 0 ? "order-last" : ""} ${FOCUS}`}
          >
            {by < 0 ? t.testimonials.previous : t.testimonials.next}
          </button>
        ))}
        <p aria-live="polite" className="whitespace-nowrap">
          <span className="sr-only">{CLIENTS[current].company}, </span>
          {current + 1} {t.testimonials.of} {CLIENTS.length}
        </p>
      </div>
    </section>
  );
}
