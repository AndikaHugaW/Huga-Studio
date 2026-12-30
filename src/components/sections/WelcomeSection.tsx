"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { m, useInView, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import FolderCard from "@/components/ui/FolderCard";
import GridLogoReveal, { type GridLogoRevealHandle } from "@/components/ui/GridLogoReveal";
import { GridBackground } from "@/components/ui/GridBackground";
import { useLanguage } from "@/components/providers/LanguageProvider";
import LocalClock from "@/components/layout/footer/LocalClock";
import { ALL_PROJECTS } from "@/constants/allProjects";
import { EMAIL, SOCIALS } from "@/constants/contact";
import { PLAN_CHOSEN } from "@/lib/plan-event";
import { settle, tilt } from "@/lib/tilt";
import { mark } from "./PlanDrawing";

const ProjectModal = dynamic(() => import("@/components/ui/ProjectModal"), { ssr: false });

const INK = "#171717";
const BLUE = "#0066ff";
const NO_LINE = "rgba(0,102,255,0)";
const LINE = "rgba(0,102,255,0.35)";

// Scroll progress at which one state hands over to the next
const A_TO_B = [0.24, 0.36];
const B_TO_C = [0.58, 0.7];

const onTilt = tilt(5);
const PANEL = "bg-white text-neutral-950 shadow-[0_0_0_1px_rgb(0_0_0/0.07),0_1px_2px_rgb(0_0_0/0.05),0_14px_30px_-14px_rgb(0_0_0/0.18)]";
const PAD = "p-2.5 md:p-3 lg:p-5";
const TITLE = "font-nippo text-[clamp(14px,4.1vw,16px)] lg:text-[clamp(1.125rem,1.7vw,1.5rem)] leading-[1.05] tracking-[-0.02em]";
const PHOTO_SIZES = "(max-width: 567px) 50vw, (max-width: 1023px) 260px, 380px";

// Small dark pieces that sit over the edge of a card
const BADGE = "absolute z-30 whitespace-nowrap rounded-full bg-neutral-950 text-sm leading-none text-white shadow-[0_12px_24px_-10px_rgb(0_0_0/0.5)]";

// The round controls of a channel; they turn blue on the highlighted row
const DISC =
  "relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ececee] text-neutral-600 transition-[background-color,color,scale] duration-300 max-lg:transition-none group-data-[current=true]:bg-[#0066ff] group-data-[current=true]:text-white lg:[@media(min-height:740px)]:h-7 lg:[@media(min-height:740px)]:w-7";

const wait = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** One state's cards: they turn in from the right and leave to the left. */
function CardSet({
  progress,
  enter,
  leave,
  active,
  idle = !active,
  children,
}: {
  progress: MotionValue<number>;
  enter?: number[];
  leave?: number[];
  active: boolean;
  idle?: boolean;
  children: ReactNode;
}) {
  const stops = [...(enter ?? [0]), ...(leave ?? [1])];
  const from = enter ? 0 : 1;
  const to = leave ? 0 : 1;
  const opacity = useTransform(progress, stops, enter && leave ? [from, 1, 1, to] : enter ? [from, 1, 1] : [1, 1, to]);
  const turn = useTransform(progress, stops, enter && leave ? [8, 0, 0, -8] : enter ? [8, 0, 0] : [0, 0, -8]);
  // --turn makes it a smaller turn below lg (globals.css, .card-stage)
  const rotate = useTransform(turn, (deg) => (deg ? `calc(${deg}deg * var(--turn, 1))` : 0));
  const scale = useTransform(turn, (deg) => 1 - Math.abs(deg) * 0.015);
  // Hidden sets must not take clicks or keyboard focus
  const visibility = useTransform(opacity, (o) => (o > 0 ? "visible" : "hidden"));
  return (
    <m.div
      data-active={active}
      // Also while it still fades out. React 18 only writes inert as a string, but its type is boolean
      {...(idle && { inert: "" as unknown as boolean })}
      style={{ opacity, rotate, scale, visibility }}
      className="card-set absolute inset-0 z-20 origin-center motion-reduce:[transform:none!important] lg:[@media(max-height:500px)]:hidden"
    >
      {children}
    </m.div>
  );
}

/** `place` puts the card on the stage and `i` in the order of entry; `className` dresses it. A
    `badge` may hang over the edge, which clips everything else. */
function Card({
  place,
  i,
  className,
  badge,
  children,
}: {
  place: string;
  i: number;
  className: string;
  badge?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      onPointerMove={onTilt}
      onPointerLeave={settle}
      style={{ "--i": i } as CSSProperties}
      className={`card-in absolute font-satoshi ${place}`}
    >
      <div className={`tilt-card relative h-full overflow-hidden rounded-[20px] lg:rounded-[24px] ${className}`}>
        {children}
        <span aria-hidden="true" className="tilt-glare" />
      </div>
      {badge}
    </div>
  );
}

/** A framed picture with its caption underneath. */
function Photo({
  src,
  alt,
  name,
  kind,
  position = "object-center",
  place,
  i,
  badge,
  frame = "bg-neutral-200",
}: {
  src: string;
  alt: string;
  name: string;
  kind: string;
  position?: string;
  place: string;
  i: number;
  badge?: ReactNode;
  frame?: string;
}) {
  return (
    <Card place={place} i={i} badge={badge} className={`${PANEL} flex flex-col p-1.5 lg:p-2`}>
      <div className={`relative min-h-0 flex-1 overflow-hidden rounded-[14px] lg:rounded-[16px] ${frame}`}>
        <Image src={src} alt={alt} fill sizes={PHOTO_SIZES} className={`zoom object-cover ${position}`} />
      </div>
      {/* Below lg the kind wraps out of sight when the name leaves it no room */}
      <p className="flex items-baseline justify-between gap-2 whitespace-nowrap px-1.5 pb-1 pt-2 text-[clamp(12px,3.6vw,14px)] leading-tight max-lg:h-[calc(1.25em+12px)] max-lg:shrink-0 max-lg:flex-wrap max-lg:overflow-hidden lg:px-2 lg:pt-2.5 lg:text-sm lg:leading-tight">
        <span className="font-medium">{name}</span>
        <span className="text-neutral-500">{kind}</span>
      </p>
    </Card>
  );
}

const Check = ({ className }: { className: string }) => (
  <svg viewBox="0 0 18 18" aria-hidden="true" className={`check-mark shrink-0 overflow-visible rounded-full ${className}`}>
    <path d="M5.2 9.3l2.5 2.5l5-5.4" pathLength={1} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** The Huga mark on a small black tile. */
const MarkTile = ({ className }: { className: string }) => (
  <span aria-hidden="true" className={`flex shrink-0 items-center justify-center bg-neutral-950 text-white ${className}`}>
    <svg viewBox="0 0 600 650" className="h-1/2 w-auto">
      <path d={mark(0, 0, 1)} fill="currentColor" />
    </svg>
  </span>
);

const Arrow = () => (
  <svg width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Huga steps out of a black square, with his details floating around him. Layers with a larger
    --depth lift further off the card while it tilts (globals.css, .tilt-card). */
function Portrait({ place, i }: { place: string; i: number }) {
  const { t } = useLanguage();
  const layer = (depth: number) => ({ "--depth": `${depth}px` }) as CSSProperties;
  const from = (value: string, ms: number) => ({ "--from": value, "--d": `${ms}ms` }) as CSSProperties;
  return (
    <Card
      place={`[container-type:size] ${place}`}
      i={i}
      className="!overflow-visible !shadow-none [--mid:50%] [--square:min(92cqw,78cqh)] [&>.tilt-glare]:hidden [@container_(min-width:220px)]:[--square:min(64cqw,82cqh)] [@container_(min-width:340px)]:[--mid:54%]"
    >
      <div className="absolute bottom-[7%] left-[var(--mid)] h-[var(--square)] w-[var(--square)] -ml-[calc(var(--square)/2)]">
        <div className="pop h-full w-full rounded-[calc(var(--square)*0.2)] bg-neutral-950" />
      </div>

      {/* The clock slides out from behind his shoulder */}
      <div className="absolute left-0 top-[calc(93%-var(--square)*0.56)] max-lg:hidden [@container_(max-width:339px)]:hidden" style={layer(12)}>
        <div className="emerge" style={from("45% 0", 520)}>
          <div className="float flex w-[calc(54cqw-var(--square)*0.1)] items-center gap-2 whitespace-nowrap rounded-full bg-white p-1.5 text-neutral-950 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_10px_22px_-10px_rgb(0_0_0/0.25)]">
            <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#dfebff] text-[#0066ff]">
              <svg viewBox="0 0 16 16" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="8" r="6.2" />
                <path d="M8 4.6V8l2.3 1.4" />
              </svg>
            </span>
            <span className="text-sm leading-[1.15]">
              <span aria-hidden="true" className="block text-xs text-[#0066ff]">
                {t.footer.localTime}
              </span>
              <span className="font-medium">
                <LocalClock pop label={t.footer.localTime} />
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* As wide as the square and a little taller, so only his head leaves it */}
      <div
        className="absolute bottom-[7%] left-[var(--mid)] -ml-[calc(var(--square)/2)] h-[calc(var(--square)*1.1)] w-[var(--square)] overflow-hidden rounded-b-[calc(var(--square)*0.2)]"
        style={layer(26)}
      >
        <div className="emerge absolute inset-0" style={from("0 60%", 220)}>
          <Image src="/images/hero/Huga 3.webp" alt={t.welcome.portraitAlt} fill sizes={PHOTO_SIZES} className="object-cover object-top" />
        </div>
      </div>

      <div aria-hidden="true" className="absolute left-[calc(var(--mid)-var(--square)*0.56)] top-[calc(93%-var(--square)*1.12)] [@container_(min-width:220px)]:left-[calc(var(--mid)-var(--square)*0.78)]" style={layer(48)}>
        <div className="pop" style={wait(420)}>
          <div className="float relative [animation-delay:-2s]">
            <MarkTile className="h-9 w-9 rounded-full !bg-[#0066ff] lg:h-12 lg:w-12" />
            <span className="ping-dot absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-[#22c55e] ring-2 ring-white lg:h-3 lg:w-3" />
          </div>
        </div>
      </div>

      <div className="absolute right-0 top-[calc(93%-var(--square)*0.56)] lg:left-[calc(var(--mid)+var(--square)*0.5-24px)] lg:right-auto lg:top-[calc(93%-var(--square)*0.82)]" style={layer(48)}>
        <div className="emerge" style={from("-40% 0", 620)}>
          <p className="float whitespace-nowrap rounded-full bg-[#0066ff] px-2.5 py-1.5 text-xs font-medium leading-[1.15] text-white shadow-[0_12px_24px_-10px_rgb(0_102_255/0.6)] [animation-delay:-3.5s] lg:px-5 lg:py-2.5 lg:text-sm lg:leading-[1.15]">
            <span className="lg:hidden">{t.welcome.years}</span>
            <span className="max-lg:hidden">
              {t.welcome.experience[0]}
              <br />
              {t.welcome.experience[1]}
            </span>
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 max-lg:inset-x-0 max-lg:flex max-lg:justify-center lg:left-[calc(var(--mid)-var(--square)*0.3)]" style={layer(48)}>
        <div className="emerge" style={from("0 60%", 740)}>
          <div className="float flex items-center gap-3 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-neutral-950 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_12px_24px_-10px_rgb(0_0_0/0.35)] [animation-delay:-1s] lg:py-2.5 lg:pl-5 lg:pr-2.5">
            <div>
              <p className="text-xs leading-tight text-[#0066ff]">{t.welcome.role}</p>
              <p className={TITLE}>Andika Huga</p>
            </div>
            {/* Three of his projects and how many more there are */}
            <div aria-hidden="true" className="flex -space-x-1.5 [@container_(max-width:339px)]:hidden">
              {["hypebeast-web-v2", "luxe-cafe-app", "islamy-web"].map((image, n) => (
                <span key={image} className="pop relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-white" style={wait(900 + n * 90)}>
                  <Image src={`/images/projects/${image}.webp`} alt="" fill sizes="64px" className="object-cover" />
                </span>
              ))}
              <span className="pop relative flex h-8 w-8 items-center justify-center rounded-full bg-[#eceef1] text-xs text-neutral-700 ring-2 ring-white" style={wait(1170)}>
                +{ALL_PROJECTS.length - 3}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

const social = (label: string) => SOCIALS.find((s) => s.label === label)!.href;
const CHANNELS = [
  {
    name: "LinkedIn",
    href: social("LinkedIn"),
    handle: "andika-huga-widyatama",
    icon: (
      <svg viewBox="2.5 2.5 19 19" fill="#0a66c2">
        <path d="M5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564ZM20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455Z" />
      </svg>
    ),
  },
  {
    name: "Gmail",
    href: `mailto:${EMAIL}`,
    handle: EMAIL,
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M1.6 20.5h3.9V11L0 6.9v12c0 .9.7 1.6 1.6 1.6Z" fill="#4285f4" />
        <path d="M18.5 20.5h3.9c.9 0 1.6-.7 1.6-1.6v-12L18.5 11Z" fill="#34a853" />
        <path d="M18.5 4.6V11L24 6.9V5.3c0-2-2.3-3.2-3.9-2Z" fill="#fbbc04" />
        <path d="M0 5.3v1.6L5.5 11V4.6L3.9 3.3C2.3 2.1 0 3.3 0 5.3Z" fill="#c5221f" />
        <path d="M5.5 11V4.6L12 9.5l6.5-4.9V11L12 15.9Z" fill="#ea4335" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: social("WhatsApp"),
    handle: "+62 878-2193-0072",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 .5A11.4 11.4 0 0 0 2.1 17.6L.5 23.5l6-1.6A11.4 11.4 0 1 0 12 .5Z" fill="#25d366" />
        <path
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"
          fill="#fff"
        />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: social("Instagram"),
    handle: "@huga_studio",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="1.9"
        className="rounded-[28%] bg-[radial-gradient(circle_at_28%_105%,#fdd663_0_12%,#f9562f_42%,#d6257f_62%,#6a3fd1_100%)]"
      >
        <rect x="4.6" y="4.6" width="14.8" height="14.8" rx="4.4" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="16.3" cy="7.7" r="1.1" fill="#fff" stroke="none" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: social("GitHub"),
    handle: "andikahuga",
    icon: (
      <svg viewBox="0 0 16 16" fill="#171717">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
      </svg>
    ),
  },
];
const GMAIL = 1;
const WHATSAPP = 2;
// Below lg only three rows fit: the place of each channel there, or -1 for none
const COMPACT_ROW = [2, -1, 0, 1, -1];

/** Every way to reach him. The highlight follows the pointer; each row opens its channel or
    copies its address. */
function Channels({ place, i, active }: { place: string; i: number; active: boolean }) {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(GMAIL);
  const [copied, setCopied] = useState<number | null>(null);
  const touched = useRef(false);
  const list = useRef<HTMLUListElement>(null);

  // Runs down the list once each time the card comes in, until the visitor points at a row.
  // GitHub is left out: low windows have no room for its row
  useEffect(() => {
    if (!active) return;
    const shown = (row: number) => list.current?.querySelector<HTMLElement>(`[data-row="${row}"]`)?.offsetHeight;
    const rows = shown(GMAIL) ? [0, 1, 2, 3, GMAIL] : [2, 3, 0].filter(shown).concat(WHATSAPP);
    if (!touched.current) setCurrent(rows[rows.length - 1]);
    if (reduced) return;
    const timers = rows.map((row, n) =>
      setTimeout(() => !touched.current && setCurrent(row), 900 + n * 850)
    );
    return () => timers.forEach(clearTimeout);
  }, [active, reduced]);

  useEffect(() => {
    if (copied === null) return;
    const id = setTimeout(() => setCopied(null), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  const pick = (row: number) => {
    touched.current = true;
    setCurrent(row);
  };
  const copy = async (row: number) => {
    pick(row);
    const { name, href } = CHANNELS[row];
    try {
      await navigator.clipboard.writeText(name === "Gmail" ? EMAIL : href);
      setCopied(row);
    } catch {
      window.location.href = href;
    }
  };

  return (
    <Card place={place} i={i} className={`${PANEL} !overflow-visible p-1 lg:p-2`}>
      {/* The tail of the bubble */}
      <span
        aria-hidden="true"
        className="absolute -bottom-[7px] left-1/2 -ml-2 h-4 w-4 rounded-br-[4px] border-b border-r border-black/[0.08] bg-white [rotate:45deg]"
      />
      <div className="relative h-full rounded-[16px] bg-[#fafafa] [container-type:size]">
        <div className="flex h-full flex-col p-1 lg:p-1.5">
          {/* Below lg: three rows of at least 44px, or two in a card under 150px */}
          <ul
            ref={list}
            aria-label={t.welcome.channels}
            className="relative grid min-h-0 flex-1 auto-rows-fr [--rows:3] max-lg:[@container_(max-height:141.9px)]:[--rows:2] lg:[--rows:5] lg:[@container_(max-height:150px)]:[--rows:4] lg:[@container_(max-height:150px)]:[&>li:last-child]:hidden"
          >
            <li
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[calc(100%/var(--rows))] rounded-full bg-[#ececee] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:translateY(calc(var(--compact-row)*100%))] lg:[transform:translateY(calc(var(--row)*100%))]"
              style={{ "--row": current, "--compact-row": Math.max(COMPACT_ROW[current], 0) } as CSSProperties}
            />
            {CHANNELS.map(({ name, href, icon }, n) => (
              <li
                key={name}
                data-row={n}
                data-current={n === current}
                onPointerEnter={() => pick(n)}
                onFocus={() => pick(n)}
                className={`group rise relative flex items-center gap-1.5 pl-2 pr-1 max-lg:order-[var(--compact-row)] md:pl-3 lg:pl-3.5 lg:pr-2.5 ${
                  COMPACT_ROW[n] < 0 ? "max-lg:hidden" : COMPACT_ROW[n] > 1 ? "max-lg:[@container_(max-height:141.9px)]:hidden" : ""
                }`}
                style={{ ...wait(120 + n * 70), "--compact-row": COMPACT_ROW[n] } as CSSProperties}
              >
                <a
                  href={href}
                  {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="mr-auto flex items-center gap-1.5 text-[clamp(12px,3.7vw,14px)] outline-none after:absolute after:inset-0 after:rounded-full focus-visible:after:ring-2 focus-visible:after:ring-[#0066ff] md:gap-2 lg:gap-3 lg:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="transition-[scale] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[current=true]:[scale:1.15] [&>svg]:h-[18px] [&>svg]:w-[18px] lg:[&>svg]:h-5 lg:[&>svg]:w-5"
                  >
                    {icon}
                  </span>
                  {name}
                </a>
                <button
                  type="button"
                  onClick={() => copy(n)}
                  aria-label={`${t.welcome.copy} ${name}`}
                  className={`${DISC} z-10 max-lg:hidden outline-none focus-visible:ring-2 focus-visible:ring-[#0066ff] focus-visible:ring-offset-2 active:scale-90`}
                >
                  <span aria-hidden="true" className="swap swap-icon grid h-3.5 w-3.5">
                    <svg data-on={copied !== n} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                      <rect x="5.5" y="5.5" width="8.5" height="8.5" rx="2.2" />
                      <path d="M10.5 5.5V4.2A2.2 2.2 0 0 0 8.3 2H4.2A2.2 2.2 0 0 0 2 4.2v4.1a2.2 2.2 0 0 0 2.2 2.2h1.3" />
                    </svg>
                    <svg data-on={copied === n} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8.6l3.3 3.2L13 4.6" />
                    </svg>
                  </span>
                </button>
                <span aria-hidden="true" className={`${DISC} pointer-events-none [&>svg]:h-3 [&>svg]:w-3`}>
                  <Arrow />
                </span>
              </li>
            ))}
          </ul>
          {/* The address of the highlighted row. Its button repeats the one in that row, so only the pointer gets it */}
          <div className="rise hidden items-center justify-between gap-3 pl-3.5 pr-1 pt-1.5 text-sm [@container_(min-height:190px)_and_(min-width:300px)]:flex" style={wait(500)}>
            <span aria-hidden="true" className="swap swap-text grid min-w-0 whitespace-nowrap text-neutral-600">
              {CHANNELS.map(({ name, handle }, n) => (
                <span key={name} data-on={n === current}>
                  {handle}
                </span>
              ))}
            </span>
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => copy(current)}
              className="swap swap-text grid shrink-0 justify-items-center rounded-full bg-[#ececee] px-3 py-1.5 font-medium leading-tight transition-[background-color,scale] duration-150 hover:bg-neutral-300 active:scale-95"
            >
              <span data-on={copied !== current}>{t.welcome.copy}</span>
              <span data-on={copied === current}>{t.footer.copied}</span>
            </button>
          </div>
        </div>
      </div>
      <span role="status" className="sr-only">
        {copied === null ? "" : t.footer.copied}
      </span>
    </Card>
  );
}

const VIVET = ALL_PROJECTS.find((project) => project.title === "Vivet") ?? null;
const VIVET_FILES = [
  { name: "jersey", image: "/images/projects/vivet-look-jersey.webp" },
  { name: "tracksuit", image: "/images/projects/vivet-look-tracksuit.webp" },
  { name: "satin jacket", image: "/images/projects/vivet-look-satin-jacket.webp" },
];

/** The Vivet collection in a folder. A picture opens the project. */
function VivetFolder({ place, i }: { place: string; i: number }) {
  const [viewing, setViewing] = useState(false);
  return (
    <>
      <div style={{ "--i": i } as CSSProperties} className={`card-in absolute flex items-end font-satoshi [container-type:size] ${place}`}>
        {/* As large as fits the box at the folder's 5:4 */}
        <div className="w-[min(100cqw,125cqh)]">
          <FolderCard label="Vivet" meta="Streetwear" files={VIVET_FILES} onFileSelect={() => setViewing(true)} />
        </div>
      </div>
      {viewing && <ProjectModal project={VIVET} isOpen onClose={() => setViewing(false)} />}
    </>
  );
}

/** The first line of a brief. The chosen service goes into the contact form's message. */
function Composer({ place, i, active }: { place: string; i: number; active: boolean }) {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const services = t.pricing.services.map((service) => service.name);
  const [chosen, setChosen] = useState(2);
  const touched = useRef(false);

  // Runs through the services once each time the card comes in, until the visitor picks one
  useEffect(() => {
    if (!active || reduced) return;
    const timers = [0, 1, 3, 2].map((service, n) =>
      setTimeout(() => !touched.current && setChosen(service), 1100 + n * 1000)
    );
    return () => timers.forEach(clearTimeout);
  }, [active, reduced]);

  const choose = (service: number) => {
    touched.current = true;
    setChosen(service);
  };

  return (
    <Card place={place} i={i} className={`${PAD} flex flex-col justify-between bg-neutral-950 text-white`}>
      <p className={`${TITLE} rise !leading-[1.2]`} style={wait(200)}>
        {t.welcome.message}{" "}
        <span className="swap swap-text inline-grid whitespace-nowrap align-bottom">
          {services.map((service, n) => (
            <span key={service} data-on={n === chosen} aria-hidden={n !== chosen} className="justify-self-start border-b border-white/50">
              {service}
            </span>
          ))}
        </span>
      </p>
      <div className="flex items-end justify-between gap-3">
        {/* A 2 x 2 switch: the white pill slides to the chosen cell */}
        <div
          role="group"
          aria-label={t.welcome.chooseService}
          className="rise relative grid grid-cols-2 rounded-[20px] bg-white/10 p-1 max-xl:hidden"
          style={wait(280)}
        >
          <span
            aria-hidden="true"
            className="absolute left-1 top-1 h-[calc(50%-4px)] w-[calc(50%-4px)] rounded-full bg-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translate(${(chosen % 2) * 100}%, ${Math.floor(chosen / 2) * 100}%)` }}
          />
          {services.map((service, n) => (
            <button
              key={service}
              type="button"
              aria-pressed={n === chosen}
              onClick={() => choose(n)}
              className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-sm leading-tight outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#0066ff] ${
                n === chosen ? "text-neutral-950" : "text-white/80 hover:text-white"
              }`}
            >
              {service}
            </button>
          ))}
        </div>
        <a
          href="#contact"
          aria-label={t.welcome.send}
          onClick={() => window.dispatchEvent(new CustomEvent(PLAN_CHOSEN, { detail: services[chosen] }))}
          className="group pop ml-auto h-11 w-11 shrink-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white"
          style={wait(380)}
        >
          <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0066ff] transition-transform duration-300 group-hover:rotate-45 group-active:scale-90">
            <Arrow />
          </span>
        </a>
      </div>
    </Card>
  );
}

/** What a Pro logo includes, as a list that ticks itself off and can be ticked by hand. */
function Checklist({ place, i, active }: { place: string; i: number; active: boolean }) {
  const { t } = useLanguage();
  const logo = t.pricing.services[0];
  const items = logo.plans[1].features.slice(1);
  const [ticked, setTicked] = useState(0); // how many the entry animation has reached
  const [off, setOff] = useState<number[]>([]);

  useEffect(() => {
    if (!active) return setTicked(0);
    const timers = [1, 2, 3].map((n) => setTimeout(() => setTicked(n), 350 + n * 260));
    return () => timers.forEach(clearTimeout);
  }, [active]);

  const isOn = (n: number) => n < ticked && !off.includes(n);
  const count = items.filter((_, n) => isOn(n)).length;

  return (
    <Card place={place} i={i} className={`${PANEL} ${PAD} flex flex-col justify-between`}>
      <div className="flex items-center justify-between gap-2">
        <p className={`${TITLE} flex items-center gap-1.5 whitespace-nowrap md:gap-2`}>
          <MarkTile className="h-6 w-6 rounded-[8px] md:h-8 md:w-8 md:rounded-[10px]" />
          {logo.name} Pro
        </p>
        <span className="flex items-center gap-2 rounded-full text-sm leading-none text-neutral-600 lg:px-2.5 lg:py-1.5 lg:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)]">
          <span aria-hidden="true" className="h-1.5 w-12 overflow-hidden rounded-full bg-neutral-200 max-lg:hidden">
            <span
              className="block h-full origin-left rounded-full bg-[#0066ff] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `scaleX(${count / items.length})` }}
            />
          </span>
          <span className="tabular-nums">
            <span key={count} className="digit">
              {count}
            </span>
            /{items.length}
          </span>
        </span>
      </div>
      {/* From tablets up the items branch off the tile above them */}
      <ul className="flex flex-1 flex-col justify-end gap-1 text-[clamp(12px,3.7vw,14px)] leading-tight max-md:mt-1.5 md:gap-0 lg:text-base lg:leading-tight">
        {items.map((feature, n) => (
          <li
            key={feature}
            className="rise relative flex flex-1 items-center border-neutral-300 md:pl-9 md:before:absolute md:before:left-4 md:before:top-0 md:before:h-1/2 md:before:w-3.5 md:before:rounded-bl-[10px] md:before:border-b md:before:border-l md:before:border-inherit md:after:absolute md:after:left-4 md:after:top-0 md:after:h-full md:after:border-l md:after:border-inherit md:last:after:hidden"
            style={wait(120 + n * 60)}
          >
            <button
              type="button"
              role="checkbox"
              aria-checked={isOn(n)}
              data-checked={isOn(n)}
              onClick={() => setOff((prev) => (prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]))}
              className="flex w-full gap-2 rounded-lg py-1 text-left text-neutral-500 max-lg:h-full max-lg:items-center max-lg:transition-none outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#0066ff] data-[checked=true]:text-neutral-950"
            >
              <Check className={`h-[1.25em] w-[1.25em] text-white ${isOn(n) ? "bg-[#0066ff]" : "shadow-[inset_0_0_0_1.5px_rgb(0_0_0/0.25)]"}`} />
              <span className="lg:hidden">{t.welcome.checklist[n]}</span>
              <span className="max-lg:hidden">{feature}</span>
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}

// Ink and tint of the label of each step
const STEP_COLORS = [
  { ink: "#b45309", tint: "#fdf0dc" },
  { ink: "#6d28d9", tint: "#efe8fd" },
  { ink: "#0052cc", tint: "#e2edff" },
];

/** A two-column task board. Huga drags the design task to Done and the next one moves up
    (globals.css, .board). Tasks share one height, so a move is a whole task plus the gaps. */
function Board({ place, i }: { place: string; i: number }) {
  const { t } = useLanguage();
  const names = ["Huga", ...t.welcome.others];

  const task = (step: number, person: number, comments: number, className = "", extra?: ReactNode) => (
    <div className={`relative h-[var(--task)] rounded-[10px] bg-white p-1.5 shadow-[0_0_0_1px_rgb(0_0_0/0.07),0_1px_3px_rgb(0_0_0/0.06)] [@container_(min-width:200px)]:p-2 ${className}`}>
      <div className="flex h-full flex-col justify-center lg:justify-between">
        <p className="text-xs font-medium leading-[1.2] [@container_(max-width:199px)]:w-min [@container_(min-width:200px)]:whitespace-nowrap [@container_(min-width:200px)]:text-[13px] [@container_(min-width:300px)]:text-sm [@container_(min-width:300px)]:leading-[1.2]">
          {t.welcome.boardTasks[step]}
        </p>
        <div className="flex items-center gap-1.5 text-xs leading-none text-neutral-600 max-lg:hidden">
          <span className="mr-auto flex items-center gap-1 rounded-full px-1.5 py-1 font-medium" style={{ background: STEP_COLORS[step].tint, color: STEP_COLORS[step].ink }}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {t.welcome.steps[step]}
          </span>
          <span className="hidden items-center gap-1 [@container_(min-width:300px)]:flex">
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round">
              <path d="M1 1.5h10v7H5L2.8 10.7V8.5H1Z" />
            </svg>
            {comments}
          </span>
          <span className="hidden [@container_(min-width:240px)]:block">
            <Avatar n={person} name={names[person]} />
          </span>
        </div>
      </div>
      {extra}
    </div>
  );

  const column = (name: string, dot: string, before: number, after: number, tasks: ReactNode, className = "") => (
    <div className="flex min-w-0 flex-1 flex-col">
      <p className="flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap px-1 pb-1 [@container_(max-width:160px)]:gap-1 [@container_(max-width:160px)]:px-0.5 text-xs font-medium leading-none [@container_(min-width:240px)]:px-1.5 [@container_(min-width:240px)]:text-[13px]">
        <span className="h-2 w-2 shrink-0 rounded-full [@container_(max-width:160px)]:hidden" style={{ background: dot }} />
        {name}
        <span className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#eceef1] text-[11px] tabular-nums text-neutral-600 [&>*]:[grid-area:1/1]">
          <span className="count-before">{before}</span>
          <span className="count-after">{after}</span>
        </span>
        <svg viewBox="0 0 12 12" className="ml-auto hidden h-3 w-3 text-neutral-500 [@container_(min-width:240px)]:block" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <path d="M6 1.5v9M1.5 6h9" />
        </svg>
      </p>
      <div className={`flex min-h-0 flex-1 flex-col gap-[var(--gap)] rounded-[12px] bg-[#f3f4f6] p-[var(--pad)] lg:rounded-[14px] ${className}`}>{tasks}</div>
    </div>
  );

  return (
    <Card place={place} i={i} className={`${PANEL} p-1.5 lg:p-2`}>
      <div className="h-full [container-type:size]">
        <div className="flex h-full flex-col [--between:6px] [--gap:5px] [--pad:3px] [--task:42px] md:[--pad:5px] lg:[--task:54px] lg:[@container_(min-width:300px)_and_(min-height:240px)]:[--task:58px]">
          <div aria-hidden="true" className="board flex min-h-0 flex-1 gap-[var(--between)]">
            {column(
              t.welcome.boardColumns[0],
              "#94a3b8",
              2,
              1,
              <>
                {task(
                  1,
                  0,
                  4,
                  "board-drag z-10",
                  <span className="board-hand absolute left-[58%] top-[44%] z-10 lg:left-[47%] lg:top-[12%]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6 drop-shadow-sm" fill="#fff" stroke="#171717" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
                      {/* Open over the task, closed while it holds it */}
                      <path className="hand-open" d="M8 12.5V5.7a1.5 1.5 0 0 1 3 0V11V4.2a1.5 1.5 0 0 1 3 0V11V5.2a1.5 1.5 0 0 1 3 0V12V7.7a1.5 1.5 0 0 1 3 0V15c0 4-2.6 6.5-6.300 6.5c-3 0-4.7-1.2-6.2-3.800L4.300 14.2a1.5 1.5 0 0 1 2.5-1.7L8 14Z" />
                      <path className="hand-closed" d="M7.5 12V10a1.5 1.5 0 0 1 3 0V11V9a1.5 1.5 0 0 1 3 0V11V9.300a1.5 1.5 0 0 1 3 0V11.5V10.5a1.5 1.5 0 0 1 3 0V15c0 4-2.4 6.5-6 6.5c-3.6 0-6.5-2-6.5-5.5V13.5a1.5 1.5 0 0 1 .5-1.5Z" />
                    </svg>
                    <span className="absolute left-4 top-5 hidden whitespace-nowrap rounded-[6px] bg-[#0066ff] px-1.5 py-1 text-xs font-medium leading-none text-white [@container_(min-width:200px)]:block">Huga</span>
                  </span>
                )}
                {task(2, 2, 2, "board-next")}
              </>
            )}
            {column(t.welcome.boardColumns[1], "#22c55e", 1, 2, task(0, 1, 3), "board-target")}
          </div>
          <p className={`${TITLE} rise px-1 pb-1 pt-2 max-lg:[@container_(max-height:162px)]:sr-only lg:hidden lg:px-3 lg:pb-1.5 lg:pt-3 lg:[@container_(min-height:185px)]:block`} style={wait(300)}>
            {t.welcome.boardTitle}
          </p>
          <p className="rise hidden px-3 pb-2 text-sm leading-tight text-neutral-600 [@container_(min-height:225px)_and_(min-width:300px)]:block" style={wait(360)}>
            {t.welcome.boardNote}
          </p>
        </div>
      </div>
    </Card>
  );
}

const TOOLS = [
  {
    name: "Figma",
    color: "#a259ff",
    icon: (
      <svg viewBox="0 0 12 18" className="h-3.5">
        <path d="M3 0h3v6H3a3 3 0 0 1 0-6Z" fill="#f24e1e" />
        <path d="M6 0h3a3 3 0 0 1 0 6H6Z" fill="#ff7262" />
        <path d="M3 6h3v6H3a3 3 0 0 1 0-6Z" fill="#a259ff" />
        <circle cx="9" cy="9" r="3" fill="#1abcfe" />
        <path d="M3 12h3v3a3 3 0 1 1-3-3Z" fill="#0acf83" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    color: "#0a0a0a",
    icon: (
      <svg viewBox="0 0 18 18" className="h-3.5">
        <circle cx="9" cy="9" r="9" fill="#0a0a0a" />
        <path d="M6.3 12.6V5.8l6 7.9M11.9 5.8v4.6" fill="none" stroke="#fff" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    name: "Supabase",
    color: "#3ecf8e",
    icon: (
      <svg viewBox="0 0 18 18" className="h-3.5">
        <path d="M10 1L2.4 10.4H8V17l7.6-9.4H10Z" fill="#3ecf8e" />
      </svg>
    ),
  },
];

// Half the distance between the outer tools, for a medium and a wide card
const SPREADS = [
  { s: 72, show: "[@container_(min-width:306px)]:hidden" },
  { s: 104, show: "hidden [@container_(min-width:306px)]:block" },
];

// A grey line with a coloured pulse on it. The first one goes into the hub
const wires = (paths: string[]) =>
  paths.map((d, n) => (
    <g key={d} className={n ? "" : "lg:[@container_(max-height:150px)]:hidden"}>
      <path d={d} stroke="#d9dce1" />
      <path d={d} stroke={n ? TOOLS[n - 1].color : BLUE} strokeWidth="2" pathLength={100} className={n ? "pulse-out" : "pulse-in"} />
    </g>
  ));

// The people on the artboard, in the order they act. Their paths are the cursor-* keyframes in globals.css
const CURSORS = [
  { color: BLUE, move: "cursor-huga" },
  { color: "#d6257f", move: "cursor-you" },
  { color: "#15803d", move: "cursor-team" },
];

/** Huga's face, or the initial of someone else on the project, in their cursor's colour. */
const Avatar = ({ n, name }: { n: number; name: string }) => (
  <span
    className="relative flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-full text-[10px] font-bold text-white ring-2 ring-white"
    style={{ background: CURSORS[n].color }}
  >
    {n ? name[0] : <Image src="/images/hero/Huga 3.webp" alt="" fill sizes="60px" className="origin-[17%_7%] scale-[1.7] object-cover object-top" />}
  </span>
);

/** A landing page being designed by several people at once. The page is laid out on a 228 x 142
    sheet: --u is one unit of it, and cursors move in percent of it. */
function Artboard({ place, i }: { place: string; i: number }) {
  const { t } = useLanguage();
  const names = ["Huga", ...t.welcome.others];
  return (
    <Card place={place} i={i} className={`${PANEL} flex flex-col p-1.5 lg:p-2`}>
      <div className="flex h-full flex-col [container-type:size]">
        <div
          aria-hidden="true"
          className="relative min-h-0 flex-1 overflow-hidden rounded-[14px] bg-[#f3f4f6] bg-[radial-gradient(#d5d8dd_1px,transparent_1px)] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)] [background-size:12px_12px] [container-type:size] lg:rounded-[16px]"
        >
          <span className="pop absolute right-2 top-2 flex items-center gap-1.5 max-lg:hidden whitespace-nowrap rounded-full bg-white py-1 pl-1 pr-2.5 text-[13px] leading-none shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_2px_6px_rgb(0_0_0/0.08)]" style={wait(450)}>
            <span className="flex -space-x-1">
              {CURSORS.map(({ color }, n) => (
                <Avatar key={color} n={n} name={names[n]} />
              ))}
            </span>
            <span>
              <b>3</b> <span className="text-neutral-600 [@container_(max-width:255px)_and_(max-height:180px)]:hidden">{t.welcome.editing}</span>
            </span>
          </span>

          <div className="absolute inset-0 flex items-center justify-center lg:pb-3 lg:pt-10">
            <div className="design relative aspect-[228/142] w-[var(--page)] [--page:min(100cqw-16px,(100cqh-28px)*1.6)] [--u:calc(var(--page)/228)] lg:[--page:min(100cqw-28px,(100cqh-54px)*1.6)]">
              <span className="absolute bottom-full left-0 mb-1 flex items-center gap-1 whitespace-nowrap text-xs font-medium leading-none text-neutral-600 max-lg:hidden">
                <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M3.5 .5v11M8.5 .5v11M.5 3.5h11M.5 8.5h11" />
                </svg>
                Landing page
              </span>

              <div className="absolute inset-0 overflow-hidden rounded-[calc(7*var(--u))] bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.12),0_6px_16px_-8px_rgb(0_0_0/0.2)]">
                <svg viewBox="0 0 228 142" className="absolute inset-0 h-full w-full">
                  <path d="M0 20H228" stroke="#e5e7eb" />
                  <path d="M12 13.5L15.5 7L19 13.5Z" fill="#171717" />
                  <path d="M152 10.5h14M175 10.5h14M198 10.5h14" stroke="#d1d5db" strokeWidth="3" strokeLinecap="round" />
                  <path d="M13 83H112M13 91H88" stroke="#d1d5db" strokeWidth="3" strokeLinecap="round" />
                  <path d="M16 129H62M76 129H94" stroke="#eceef1" strokeWidth="8" strokeLinecap="round" />
                  {/* The picture before it is designed */}
                  <path d="M138.5 31.5H215.5V118.5H138.5ZM138.5 118.5L215.5 31.5" fill="#f9fafb" stroke="#c4c8ce" />
                </svg>
                <span className="absolute left-[10%] top-[7.4%] text-[calc(7.5*var(--u))] font-bold leading-none -translate-y-1/2">HYPEBEAST</span>
                <span className="design-picture absolute left-[60.5%] top-[22%] h-[62%] w-[34.3%] overflow-hidden rounded-[calc(6*var(--u))] bg-[linear-gradient(160deg,#a9cbff,#e3eeff)]">
                  <span className="absolute right-[16%] top-[14%] aspect-square w-[24%] rounded-full bg-white" />
                  <span className="design-hill absolute -left-[12%] top-[56%] aspect-square w-[124%] rounded-full bg-[#0066ff]" />
                </span>
                <span className="absolute left-[5.3%] top-[26%] whitespace-nowrap text-[calc(16.5*var(--u))] font-bold leading-[1.08] tracking-[-0.03em]">
                  <span className="design-line block">Exclusive</span>
                  <span className="design-line block">collection.</span>
                </span>
                <span className="design-button absolute left-[5.3%] top-[69%] flex h-[14%] w-[27.5%] items-center justify-center whitespace-nowrap rounded-full bg-neutral-950 text-[calc(7.5*var(--u))] font-bold text-white">
                  Explore more
                </span>
              </div>

              <span className="design-frame absolute left-[3.5%] top-[24%] h-[30%] w-[54%] border-[1.5px] border-[#0066ff]">
                {["-left-[3px] -top-[3px]", "-right-[3px] -top-[3px]", "-bottom-[3px] -left-[3px]", "-bottom-[3px] -right-[3px]"].map((corner) => (
                  <span key={corner} className={`absolute h-[5px] w-[5px] border border-[#0066ff] bg-white ${corner}`} />
                ))}
                <span className="design-tag absolute -left-[1.5px] bottom-full rounded-t-[4px] bg-[#0066ff] px-1.5 py-[3px] text-[11px] font-medium leading-none text-white">
                  Heading
                </span>
              </span>

              {CURSORS.map(({ color, move }, n) => (
                <span key={move} className={`design-cursor ${move} absolute inset-0 ${n === 2 ? "max-lg:hidden" : ""}`}>
                  <svg viewBox="0 0 20 20" className="absolute -left-[2px] -top-[2px] h-[18px] w-[18px] drop-shadow-sm">
                    <path d="M2 2l15 6-6.6 2.4L8 17Z" fill={color} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
                  </svg>
                  <span className={`absolute left-3 top-3.5 whitespace-nowrap rounded-[6px] px-1.5 py-1 text-xs font-medium leading-none text-white ${n === 1 ? "[@container_(max-width:250px)]:-left-5" : ""}`} style={{ background: color }}>
                    {names[n]}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
        <p className={`${TITLE} rise px-1 pb-1 pt-2 lg:hidden lg:px-3 lg:pb-1.5 lg:pt-3 lg:[@container_(min-height:185px)]:block`} style={wait(300)}>
          {t.welcome.designTitle}
        </p>
        <p className="rise hidden px-3 pb-2 text-sm leading-tight text-neutral-600 [@container_(min-height:225px)_and_(min-width:300px)]:block" style={wait(360)}>
          {t.welcome.designNote}
        </p>
      </div>
    </Card>
  );
}

/** A brief goes into the studio and comes out through the three tools behind Honda
    Pekalongan. It runs down, with sizes in px so the lines meet the pieces at any card size.
    Below lg it runs to the right on a 123 x 82 sheet, where --u is one unit. */
function Workflow({ place, i }: { place: string; i: number }) {
  const { t } = useLanguage();
  return (
    <Card place={place} i={i} className={PANEL}>
      <div className="flow flex h-full flex-col p-2.5 [container-type:size] lg:px-5 lg:[@media(min-height:800px)]:py-4">
        <div className="relative m-auto flex h-[calc(82*var(--u))] w-[calc(123*var(--u))] items-center [--u:min(100cqw/123,(100cqh-38px)/82,1.6px)] max-lg:justify-between lg:h-auto lg:w-full lg:flex-col lg:[--brief:58px] lg:[@container_(max-height:150px)]:[--brief:0px] lg:[@container_(min-height:185px)]:mt-0">
          <svg aria-hidden="true" viewBox="0 0 123 82" fill="none" strokeWidth="1.5" strokeLinecap="round" className="wire absolute inset-0 h-full w-full lg:hidden">
            {wires(["M30 41H50", "M79 41C93 41 86 12 99 12", "M79 41H99", "M79 41C93 41 86 70 99 70"])}
          </svg>
          {SPREADS.map(({ s, show }) => (
            <svg
              key={s}
              aria-hidden="true"
              width={s * 2 + 4}
              height="126"
              viewBox={`${-s - 2} 0 ${s * 2 + 4} 126`}
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              className={`wire absolute left-1/2 top-[calc(var(--brief)-58px)] -translate-x-1/2 max-lg:hidden ${show}`}
            >
              {wires([
                "M0 40V78",
                ...[-1, 0, 1].map((side) =>
                  side ? `M0 78C0 106 ${side * 10} 110 ${side * 24} 110H${side * (s - 14)}Q${side * s} 110 ${side * s} 126` : "M0 78V126"
                ),
              ])}
            </svg>
          ))}
          <div className="pop relative whitespace-nowrap lg:mb-3.5 lg:flex lg:h-11 lg:items-center lg:gap-2.5 lg:rounded-[14px] lg:bg-white lg:p-1.5 lg:pr-3.5 lg:shadow-[0_0_0_1px_rgb(0_0_0/0.09),0_2px_5px_rgb(0_0_0/0.06)] lg:[@container_(max-height:150px)]:hidden" style={wait(200)}>
            <span aria-hidden="true" className="flex h-[calc(30*var(--u))] w-[calc(30*var(--u))] items-center justify-center rounded-[calc(9*var(--u))] bg-[#dfebff] text-[#0066ff] lg:h-8 lg:w-8 lg:rounded-[9px]">
              <svg viewBox="0 0 16 16" className="h-1/2 w-1/2 lg:h-4 lg:w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.5 1.8H4.6A1.6 1.6 0 0 0 3 3.4v9.2a1.6 1.6 0 0 0 1.6 1.6h6.8a1.6 1.6 0 0 0 1.6-1.6V5.3ZM9.5 1.8v3.5H13M5.8 8.4h4.4M5.8 11h2.8" />
              </svg>
            </span>
            <span className="text-xs leading-none max-lg:absolute max-lg:left-1/2 max-lg:top-full max-lg:mt-1 max-lg:-translate-x-1/2 lg:text-sm lg:leading-[1.2]">
              <span className="block font-bold">{t.welcome.steps[0]}</span>
              <span className="block text-neutral-600 max-lg:hidden">Honda Pekalongan</span>
            </span>
          </div>
          <span aria-hidden="true" className="pop relative" style={wait(450)}>
            <span className="hub relative flex h-[calc(30*var(--u))] w-[calc(30*var(--u))] items-center justify-center rounded-full bg-white text-[#0066ff] lg:h-10 lg:w-10">
              <svg viewBox="0 0 600 650" className="h-[45%] lg:h-[18px]">
                <path d={mark(0, 0, 1)} fill="currentColor" />
              </svg>
            </span>
          </span>
          <ul className="relative text-sm font-medium max-lg:flex max-lg:h-full max-lg:flex-col max-lg:justify-between lg:mt-7 lg:grid lg:grid-cols-[repeat(3,72px)] lg:justify-items-center lg:[@container_(min-width:306px)]:grid-cols-[repeat(3,104px)]">
            {TOOLS.map(({ name, color, icon }, n) => (
              <li key={name} className="pop" style={wait(700 + n * 90)}>
                <span className="arrive flex h-[calc(24*var(--u))] items-center gap-1.5 whitespace-nowrap rounded-full bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.09)] max-lg:w-[calc(24*var(--u))] lg:h-8 lg:p-1 [@container_(min-width:306px)]:pr-3">
                  <span aria-hidden="true" className="flex h-full w-full shrink-0 items-center justify-center rounded-full max-lg:[&>svg]:h-[58%] lg:h-6 lg:w-6" style={{ background: `${color}1f` }}>
                    {icon}
                  </span>
                  <span className="[@container_(max-width:305px)]:sr-only">{name}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className={`${TITLE} rise lg:hidden lg:[@container_(min-height:185px)]:block`} style={wait(300)}>
          {t.welcome.flowTitle}
        </p>
        <p className="rise mt-1.5 hidden text-sm leading-tight text-neutral-600 [@container_(min-height:206px)_and_(min-width:300px)]:block" style={wait(360)}>
          {t.welcome.flowNote}
        </p>
      </div>
    </Card>
  );
}

export default function WelcomeSection() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const { scrollYProgress } = useScroll({ target: scrollTrackRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { damping: 35, stiffness: 90, mass: 0.15, restDelta: 0.001 });

  // The state on screen. Its cards play their entrance each time it comes in
  const seen = useInView(scrollTrackRef, { once: true, margin: "0px 0px -45% 0px" });
  const [active, setActive] = useState<"A" | "B" | "C">("A");
  useEffect(
    () => progress.on("change", (v) => setActive(v < 0.3 ? "A" : v < 0.64 ? "B" : "C")),
    [progress]
  );

  // The sets share one spot on screen, so the logo grid waits for its own set instead of the viewport
  const logoGrid = useRef<GridLogoRevealHandle>(null);
  const tasksSeen = useRef(false);
  useEffect(() => {
    if (active !== "B" || tasksSeen.current) return;
    tasksSeen.current = true;
    logoGrid.current?.replay();
  }, [active]);

  const peopleColor = useTransform(progress, A_TO_B, [BLUE, INK]);
  const peopleLine = useTransform(progress, A_TO_B, [LINE, NO_LINE]);
  const tasksColor = useTransform(progress, [...A_TO_B, ...B_TO_C], [INK, BLUE, BLUE, INK]);
  const tasksLine = useTransform(progress, [...A_TO_B, ...B_TO_C], [NO_LINE, LINE, LINE, NO_LINE]);
  const workflowsColor = useTransform(progress, B_TO_C, [INK, BLUE]);
  const workflowsLine = useTransform(progress, B_TO_C, [NO_LINE, LINE]);

  return (
    <div ref={scrollTrackRef} className="relative h-[300vh] bg-white">
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden px-3 pt-[84px] lg:h-screen lg:px-4 lg:pt-[92px]">
        <GridBackground className="opacity-40" dotColor="rgba(0, 0, 0, 0.05)" size={20} />

        <div className="card-stage relative flex w-full items-center justify-center lg:mb-4 lg:h-[min(720px,calc(100svh-116px))] lg:max-w-[1360px]">
          <h2 className="z-10 max-w-full select-none text-center font-sf-pro text-[clamp(20px,min(6vw,4.2svh),36px)] font-normal leading-[1.3] tracking-tight text-neutral-900 max-lg:[text-wrap:balance] lg:max-w-[760px] lg:text-[40px] lg:leading-[1.38]">
            {t.welcome.before}
            <m.span style={{ color: peopleColor, borderColor: peopleLine }} className="border-b pb-0.5">
              {t.welcome.people}
            </m.span>
            ,{" "}
            <m.span style={{ color: tasksColor, borderColor: tasksLine }} className="border-b pb-0.5">
              {t.welcome.tasks}
            </m.span>{" "}
            {t.welcome.and}{" "}
            <m.span style={{ color: workflowsColor, borderColor: workflowsLine }} className="border-b pb-0.5">
              {t.welcome.workflows}
            </m.span>
            {t.welcome.after}
          </h2>

          {/* People: who you talk to, how to reach him, who the work is for */}
          <CardSet progress={progress} leave={A_TO_B} active={seen && active === "A"} idle={active !== "A"}>
            <Portrait i={0} place="slot-tl lg:left-[2%] lg:top-0 lg:h-[35%] lg:w-[29%] lg:[@media(max-height:680px)]:h-[33%] lg:[@media(min-height:800px)]:h-[37%]" />

            <Channels
              i={1}
              active={seen && active === "A"}
              place="slot-tr lg:right-0 lg:top-0 lg:h-[35%] lg:w-[29%] lg:[@media(max-height:680px)]:h-[33%] lg:[@media(min-height:800px)]:h-[37%]"
            />

            <VivetFolder i={2} place="slot-bl lg:bottom-[1%] lg:left-[2%] lg:h-[33%] lg:w-[29%]" />
            <Composer
              i={3}
              active={seen && active === "A"}
              place="slot-br lg:bottom-0 lg:right-[3%] lg:h-[33%] lg:w-[26%]"
            />
          </CardSet>

          {/* Tasks: what gets made. One logo job: its list, its grid, the mark, the mark in use */}
          <CardSet progress={progress} enter={A_TO_B} leave={B_TO_C} active={active === "B"}>
            <Checklist
              i={0}
              active={active === "B"}
              place="slot-tl lg:left-0 lg:top-[3%] lg:h-[31%] lg:w-[28%]"
            />
            <Photo
              i={1}
              src="/images/projects/vivet-v2.webp"
              alt="Vivet logo"
              name="Vivet"
              kind="Logo Design"
              place="slot-tr lg:right-[4%] lg:top-0 lg:h-[32%] lg:w-[27%]"
              // The narrow card below lg would crop the logo: show its whole width, fading into black
              frame="bg-neutral-950 lg:bg-neutral-200"
              position="max-lg:object-contain max-lg:[transform:scale(1.14)] max-lg:[mask-image:linear-gradient(#0000,#000_18%_82%,#0000)]"
              badge={
                <span className={`${BADGE} pop left-2.5 top-2.5 flex gap-2 !text-xs !leading-none max-lg:bg-white max-lg:px-2.5 max-lg:py-1 max-lg:text-neutral-950 lg:-left-6 lg:top-4 lg:gap-3 lg:px-3.5 lg:py-2.5 lg:!text-sm lg:!leading-none`} style={wait(350)}>
                  {["SVG", "PNG", "PDF"].map((format) => (
                    <span key={format}>{format}</span>
                  ))}
                </span>
              }
            />
            <Card
              i={2}
              place="slot-bl slot-square aspect-square lg:bottom-0 lg:left-[5%] lg:h-[33%] lg:[@media(min-height:800px)]:h-[37%]"
              className="bg-[#0066ff] text-white"
            >
              <GridLogoReveal
                ref={logoGrid}
                trigger="manual"
                className="aspect-auto h-full rounded-none [--grid-logo-bg:#0066ff] [--grid-logo-overlay:#99c2ff]"
              />
            </Card>
            <Photo
              i={3}
              src="/images/projects/label.webp"
              alt="Vivet sign, bag and clothing label"
              name="Vivet"
              kind="Branding"
              place="slot-br lg:bottom-[3%] lg:right-0 lg:h-[31%] lg:w-[30%]"
              badge={
                // Taken from the photo: the sign, the wrap and the hoodie
                <span aria-hidden="true" className={`${BADGE} pop left-2.5 top-2.5 flex gap-1.5 p-1.5 lg:-left-5 lg:top-6 lg:p-2.5`} style={wait(350)}>
                  {["#292927", "#ddbebb", "#4872ad"].map((color) => (
                    <span key={color} className="h-3.5 w-3.5 rounded-full ring-1 ring-white/30 lg:h-5 lg:w-5" style={{ background: color }} />
                  ))}
                </span>
              }
            />
          </CardSet>

          {/* Workflows: how it gets made. One website: wireframe, tools, steps, result */}
          <CardSet progress={progress} enter={B_TO_C} active={active === "C"}>
            <Artboard i={0} place="slot-tl lg:left-[3%] lg:top-0 lg:h-[35%] lg:w-[27%] lg:[@media(max-height:680px)]:h-[33%] lg:[@media(min-height:800px)]:h-[37%]" />

            <Workflow i={1} place="slot-tr lg:right-0 lg:top-0 lg:h-[35%] lg:w-[28%] lg:[@media(max-height:680px)]:h-[33%] lg:[@media(min-height:800px)]:h-[37%]" />
            <Board i={2} place="slot-bl lg:bottom-0 lg:left-0 lg:h-[35%] lg:w-[27%] lg:[@media(max-height:680px)]:h-[33%] lg:[@media(min-height:800px)]:h-[37%]" />
            <Photo
              i={3}
              src="/images/projects/hypebeast-web-v2.webp"
              alt="HYPEBEAST website on a laptop"
              name="HYPEBEAST Website"
              kind="Web Design"
              position="object-[73%_8%]"
              place="slot-br lg:bottom-0 lg:right-[4%] lg:h-[33%] lg:w-[28%]"
            />
          </CardSet>
        </div>
      </div>
    </div>
  );
}
