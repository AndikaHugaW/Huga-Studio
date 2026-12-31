"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { findProject, projectHref } from "@/constants/allProjects";

interface Client {
  name: string;
  company: string;
  /** Company name as the tabs show it */
  short: string;
  /** Project slug, for its title and link */
  project: string;
  /** Flat screenshot, no device mockup. Missing: a panel with the project's name and scope stands in */
  image?: { src: string; width: number; height: number };
  /** Where the screenshot starts and where it stops to show the key phrase, in % like object-position */
  startX?: number;
  startY?: number;
  focusX?: number;
  focusY?: number;
  /** Size of the screenshot, 1 being just enough to cover its frame */
  zoom?: number;
}

// quote, keyPhrase, alt and scope live in the dictionary (testimonials.items) and pair up by index.
// Each client has approved their quote: ask them again before changing its meaning.
const CLIENTS: Client[] = [
  {
    name: "Tauchid Ismail",
    company: "Honda Pekalongan",
    short: "Honda",
    project: "honda-pekalongan",
    image: { src: "/images/projects/honda-pekalongan-screen.webp", width: 2240, height: 1218 },
    startX: 100,
    startY: 0,
    focusX: 0,
    focusY: 100,
    zoom: 1.25,
  },
  // TODO asset: flat screenshot of the Chery Salatiga website
  { name: "Samuel Karunia", company: "Chery Salatiga", short: "Chery", project: "chery-salatiga-web" },
  // TODO asset: flat screenshot of the KIA Semarang website
  { name: "Ari Cahyo", company: "KIA Masati Semarang", short: "KIA", project: "kia-semarang-web" },
  {
    name: "Jamaluddin Kamal",
    company: "ISLAMY",
    short: "ISLAMY",
    project: "islamy-academy-ai",
    image: { src: "/images/projects/islamy-screen.webp", width: 2240, height: 1694 },
    startX: 0,
    startY: 0,
    focusX: 94,
    focusY: 26,
    zoom: 1.6,
  },
  // TODO asset: flat screenshot of the SYMBIOX website
  { name: "Deva Ajikusuma", company: "Nestlé Indonesia", short: "Nestlé", project: "symbiox-web" },
  // TODO asset: flat screenshot of the AERUN store
  { name: "Kevin", company: "AERUN", short: "AERUN", project: "aerun-web" },
];

const FOCUS =
  "outline-none focus-visible:ring-[3px] focus-visible:ring-[#0066ff] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b0c14]";

const UNDERLINE =
  "absolute inset-x-0 -bottom-[0.02em] h-[0.07em] origin-left bg-[#0066ff] ease-linear motion-reduce:transition-none";

/** object-position as a transform, so that moving it costs no layout or paint. */
const position = (x = 50, y = 50) => `translate(calc(${x} * (1cqw - 1%)), calc(${y} * (1cqh - 1%)))`;

/** The quote, its key phrase underlined once the screenshot has arrived at what the phrase names. */
function Quote({ quote, keyPhrase, active }: { quote: string; keyPhrase: string; active: boolean }) {
  const [before, after] = quote.split(keyPhrase);
  const words = keyPhrase.split(" ");
  const each = 300 / words.length;
  return (
    <blockquote className="font-nippo font-medium text-[clamp(1.75rem,3.4vw,3.5rem)] leading-[1.1] tracking-[-0.02em] [text-wrap:balance]">
      “{before}
      {words.map((word, i) => (
        // Word by word, so the phrase may wrap. The space gets its own line, which is gone with it at a line end
        <span key={i}>
          <span className="relative whitespace-nowrap">
            {word}
            <span
              aria-hidden="true"
              className={`${UNDERLINE} ${active ? "scale-x-100 transition-transform" : "scale-x-0"}`}
              style={{ transitionDuration: `${each}ms`, transitionDelay: `${600 + i * each}ms` }}
            />
          </span>
          {i < words.length - 1 && (
            <span className="relative">
              {" "}
              <span
                aria-hidden="true"
                className={`${UNDERLINE} ${active ? "scale-x-100 transition-transform duration-0" : "scale-x-0"}`}
                style={{ transitionDelay: `${600 + (i + 1) * each}ms` }}
              />
            </span>
          )}
        </span>
      ))}
      {after}”
    </blockquote>
  );
}

/** Each quote points at its proof: choose a client and their project moves to the part they mention. */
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
    <section aria-label={t.testimonials.label} className="relative overflow-hidden bg-[#0b0c14] text-white py-20">
      <h2 className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24 font-nippo text-xl">{t.testimonials.heading}</h2>

      {/* Every client sits in the same cell, so the section keeps the height of the longest quote */}
      <div
        className="mt-8 lg:mt-10 grid"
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
          const { quote, keyPhrase, alt, scope } = t.testimonials.items[i];
          const active = i === current;
          const project = findProject(client.project)!;
          return (
            <div
              key={client.name}
              role="tabpanel"
              id={`testimonial-${i}`}
              aria-labelledby={`testimonial-tab-${i}`}
              aria-hidden={!active}
              className={`[grid-area:1/1] grid min-w-0 grid-rows-[auto_1fr] lg:grid-cols-2 lg:grid-rows-1 ${active ? "z-10" : "pointer-events-none"}`}
            >
              {/* From 1800px on, the text keeps to the page's column while the screenshot still meets the edge */}
              <figure
                className={`max-lg:row-start-2 flex flex-col lg:justify-end px-6 md:px-12 lg:pl-[max(6rem,calc(100%-804px))] lg:pr-12 xl:pr-16 pt-8 lg:pt-0 transition-[opacity,visibility] motion-reduce:transition-none ${active ? "visible opacity-100 duration-200 delay-100" : "invisible opacity-0 duration-100"}`}
              >
                <Quote quote={quote} keyPhrase={keyPhrase} active={active} />
                <figcaption className="mt-8 font-satoshi">
                  <span className="block font-nippo text-xl md:text-2xl leading-tight">{client.name}</span>
                  <span className="mt-1 block text-base text-white/75">{client.company}</span>
                </figcaption>
                <Link
                  href={projectHref(project)}
                  prefetch={active}
                  className={`mt-3 inline-flex min-h-11 items-center self-start font-satoshi text-base underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white ${FOCUS}`}
                >
                  {t.testimonials.viewProject.replace("{project}", project.title)}
                </Link>
              </figure>

              {/* The last client stays underneath until the new one has faded in over it */}
              <div
                className={`relative row-start-1 h-[19rem] md:h-[46svh] lg:col-start-2 lg:h-[max(66svh,34rem)] overflow-hidden [container-type:size] motion-reduce:transition-none ${active ? "visible opacity-100 transition-opacity duration-200" : "invisible opacity-0 transition-[opacity,visibility] duration-0 delay-200"}`}
              >
                {client.image ? (
                  <Image
                    src={client.image.src}
                    width={client.image.width}
                    height={client.image.height}
                    alt={alt}
                    loading="lazy"
                    sizes="(min-width: 1024px) 90vw, 200vw"
                    className={`h-auto max-w-none ease-out motion-reduce:transition-none ${active ? "transition-transform duration-[600ms]" : "transition-transform duration-0 delay-200"}`}
                    style={{
                      width: `calc(${client.zoom} * max(100cqw, 100cqh * ${client.image.width / client.image.height}))`,
                      transform: active ? position(client.focusX, client.focusY) : position(client.startX, client.startY),
                    }}
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between bg-[#e9ebf2] p-6 md:p-10 xl:p-14 text-[#0b0c14]">
                    <p className="font-nippo font-medium text-[clamp(3.25rem,7vw,8rem)] leading-[0.9] tracking-[-0.03em]">
                      {project.title.split(" ").map((word) => (
                        <span key={word} className="block">
                          {word}{" "}
                        </span>
                      ))}
                    </p>
                    <p className="max-w-[28ch] font-satoshi text-lg md:text-2xl leading-snug">{scope}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div
        role="tablist"
        aria-label={t.testimonials.label}
        onKeyDown={onTabKey}
        className="mx-auto mt-10 hidden max-w-[1800px] grid-cols-6 gap-x-6 px-12 md:grid lg:px-24"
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
              className={`min-h-14 border-t-[3px] pt-3 text-left font-nippo text-xl lg:text-2xl transition-colors duration-200 ${FOCUS} ${active ? "border-white" : "border-transparent text-white/65 hover:text-white"}`}
            >
              {short}
            </button>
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
