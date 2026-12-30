"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { GlassSegmented, usePress, useRefraction, type GlassShape } from "@zakisheriff/liquid-glass";
import "@zakisheriff/liquid-glass/styles.css";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { PLAN_CHOSEN } from "@/lib/plan-event";
import PlanDrawing from "./PlanDrawing";

// The same three prices apply to every service. Copy lives in the dictionary (pricing.services).
const PLANS = [
  { name: "Basic", price: "$100" },
  { name: "Pro", price: "$1,000" },
  { name: "Enterprise", price: "$5,000" },
];
const HIGHLIGHTED = 1;

const MAX_TILT = 7; // degrees, at the edge of the card
const buttonShape: GlassShape = { kind: "surface", bezel: 16, thickness: 24 };

const depth = (px: number) => ({ "--depth": `${px}px` }) as React.CSSProperties;

function PlanButton({ label, choice, highlighted }: { label: string; choice: string; highlighted: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useRefraction(ref, buttonShape);
  usePress(ref);
  return (
    <a
      ref={ref}
      href="#contact"
      onClick={() => window.dispatchEvent(new CustomEvent(PLAN_CHOSEN, { detail: choice }))}
      className={`lg-glass group flex h-16 w-full items-center justify-between whitespace-nowrap rounded-full pl-6 pr-1.5 text-base md:max-lg:h-[60px] md:max-lg:pl-3 md:max-lg:text-sm lg:h-[clamp(56px,6.8vh,72px)] outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        highlighted
          ? "text-white [--lg-edge:rgb(255_255_255/0.35)] [--lg-glass-fill:rgb(255_255_255/0.16)] hover:[--lg-glass-fill:rgb(255_255_255/0.28)] focus-visible:ring-white focus-visible:ring-offset-[#0066ff]"
          : "text-neutral-950 [--lg-glass-fill:rgb(255_255_255/0.6)] hover:[--lg-glass-fill:rgb(255_255_255/0.9)] focus-visible:ring-[#0066ff]"
      }`}
    >
      {label}
      <span
        aria-hidden="true"
        className={`flex aspect-square h-[calc(100%-12px)] shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
          highlighted ? "bg-white text-[#0066ff]" : "bg-[#0066ff] text-white"
        }`}
      >
        <svg width="15" height="15" viewBox="0 0 14 14" fill="none">
          <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );
}

function PlanCard({ service, plan, drawn }: { service: number; plan: number; drawn: boolean }) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const { name, price } = PLANS[plan];
  const { name: serviceName, plans } = t.pricing.services[service];
  const { description, features } = plans[plan];
  const highlighted = plan === HIGHLIGHTED;
  const rule = highlighted ? "border-white/25" : "border-black/10";
  const muted = highlighted ? "" : "text-neutral-600";

  // Written straight to the DOM, so moving the pointer re-renders nothing. Mouse only: on touch
  // the card would tilt while scrolling.
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    card.dataset.tilting = "";
    card.style.setProperty("--tilt-x", `${-y * 2 * MAX_TILT}deg`);
    card.style.setProperty("--tilt-y", `${x * 2 * MAX_TILT}deg`);
  };
  const settle = () => {
    const card = cardRef.current;
    if (!card) return;
    delete card.dataset.tilting;
    card.style.removeProperty("--tilt-x");
    card.style.removeProperty("--tilt-y");
  };

  // The article stays flat and takes the pointer; only the card inside it tilts, so the edge
  // never slips out from under the pointer
  return (
    <article onPointerMove={tilt} onPointerLeave={settle} className="grid md:row-span-6 md:grid-rows-subgrid">
      <div
        ref={cardRef}
        className={`tilt-card grid rounded-[24px] p-7 md:row-span-6 md:grid-rows-subgrid md:p-6 md:max-lg:px-5 lg:px-8 lg:py-[clamp(20px,3vh,36px)] ${
          highlighted ? "bg-[#0066ff] text-white" : "bg-[#f3f4f6]"
        }`}
      >
        <h3 className="text-2xl leading-none tracking-[-0.02em] lg:text-[clamp(1.5rem,1.8vw,2rem)]" style={depth(24)}>
          {name}
        </h3>

        <div className="relative my-8 h-[170px] md:h-auto lg:my-[clamp(16px,2.4vh,32px)]" style={depth(56)}>
          {/* Absolute, so the drawing fills its row without setting the row's height.
              Remounted per service, so the new drawing draws itself. */}
          <div className="absolute inset-0 m-auto max-h-[320px]">
            <PlanDrawing key={service} service={service} plan={plan} drawn={drawn} />
          </div>
        </div>

        <p style={depth(36)}>
          <span className={`block font-satoshi text-base leading-snug ${muted}`}>{t.pricing.startingFrom}</span>
          <span className="mt-2 flex flex-wrap items-baseline gap-x-2">
            <span className="text-[3rem] leading-none tracking-[-0.05em] lg:text-[clamp(3rem,min(4.4vw,5.8vh),5.5rem)]">{price}</span>
            <span className={`font-satoshi text-base ${muted}`}>{t.pricing.perProject}</span>
          </span>
        </p>

        <p
          className="mt-6 max-w-[24rem] text-balance font-satoshi text-lg font-medium leading-[1.3] lg:mt-[clamp(10px,2vh,28px)] lg:text-[clamp(1rem,2vh,1.125rem)]"
          style={depth(24)}
        >
          {description}
        </p>

        <ul className={`mt-6 border-t lg:mt-[clamp(10px,2vh,28px)] ${rule}`} style={depth(16)}>
          {features.map((feature) => (
            <li
              key={feature}
              className={`border-b py-3 font-satoshi text-base leading-snug last:border-b-0 lg:py-[clamp(4px,calc(2vh-11px),13px)] ${rule}`}
            >
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-6 self-end lg:mt-[clamp(10px,2vh,24px)]" style={depth(40)}>
          <PlanButton
            label={`${t.pricing.choose} ${name}`}
            choice={`${serviceName}, ${name} (${price})`}
            highlighted={highlighted}
          />
        </div>
      </div>
    </article>
  );
}

export default function PricingSection() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const plansRef = useRef<HTMLDivElement>(null);
  const drawn = useInView(plansRef, { once: true, margin: "0px 0px -20% 0px" });
  const { services } = t.pricing;

  // On desktop the cards end just above the fold, with only the bottom padding below it: sizes
  // follow the window height (vh), and the drawings take whatever height is left
  return (
    <section
      id="pricing"
      data-theme="light"
      className="relative w-full overflow-hidden bg-white font-nippo text-neutral-950"
    >
      <div className="mx-auto flex max-w-[1640px] flex-col gap-12 px-4 pb-16 pt-20 sm:px-6 md:pt-24 lg:min-h-[101.2svh] lg:px-4 lg:gap-[clamp(24px,calc(9vh-44px),56px)] lg:pb-[clamp(16px,2.4vh,40px)] lg:pt-[clamp(88px,10vh,128px)]">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="text-[clamp(2.25rem,4.6vw,2.75rem)] leading-none tracking-[-0.035em] lg:text-[clamp(2rem,min(3.1vw,4.6vh),3.5rem)]">
            {t.pricing.titleLine1} <br className="hidden lg:block" />
            {t.pricing.titleLine2}
          </h2>
          <p className="max-w-[36rem] font-satoshi text-lg leading-[1.4] text-neutral-600 md:justify-self-end md:text-end xl:text-[clamp(1.125rem,2.1vh,1.3125rem)]">
            {t.pricing.description}
          </p>
        </div>

        <GlassSegmented
          options={services.map((service) => service.name)}
          value={active}
          onChange={setActive}
          aria-label={t.pricing.servicesLabel}
          className="pricing-tabs"
        />

        {/* Plans: rows line up across the three cards through the subgrid */}
        <div
          ref={plansRef}
          role="tabpanel"
          aria-label={services[active].name}
          className="grid flex-1 gap-y-5 md:grid-cols-3 md:grid-rows-[auto_190px_repeat(3,auto)_1fr] md:gap-x-4 md:gap-y-0 lg:grid-rows-[auto_minmax(max(100px,11vh),1fr)_repeat(4,auto)] lg:gap-x-4"
        >
          {PLANS.map((plan, i) => (
            <PlanCard key={plan.name} service={active} plan={i} drawn={drawn} />
          ))}
        </div>
      </div>
    </section>
  );
}
