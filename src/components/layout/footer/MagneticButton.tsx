"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const PULL = 0.35; // share of the cursor offset the button follows
const SPRING = { stiffness: 180, damping: 14, mass: 0.6 };

/**
 * Large round CTA. On md+ it follows the cursor within an ~80px zone around it
 * and springs back on leave; on hover a fill grows from the point the cursor
 * entered. Below md it is a plain full-width pill.
 */
export default function MagneticButton({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const reduced = useReducedMotion() ?? false;
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);
  const [hovered, setHovered] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 }); // % within the button

  const handleZoneMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse" || !buttonRef.current) return;
    const r = buttonRef.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * PULL);
    y.set((e.clientY - (r.top + r.height / 2)) * PULL);
  };

  const handleZoneLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleEnter = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
    setHovered(true);
  };

  const label_ = (
    <span className="relative z-10 inline-flex items-center gap-2">
      {label}
      <span aria-hidden className="transition-transform duration-500 group-hover:rotate-45">
        ↗
      </span>
    </span>
  );

  return (
    <>
      {/* Mobile: plain full-width button */}
      <a
        href={href}
        onClick={onClick}
        className="group md:hidden flex h-16 w-full items-center justify-center rounded-full bg-[#0066ff] text-base text-white tracking-tight transition-colors duration-300 active:bg-[#0055dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066ff]"
      >
        {label_}
      </a>

      {/* md+: magnetic. The padded zone widens the pull area by 80px without moving layout. */}
      <div
        className="hidden md:inline-block -m-20 p-20"
        onPointerMove={handleZoneMove}
        onPointerLeave={handleZoneLeave}
      >
        <motion.a
          ref={buttonRef}
          href={href}
          onClick={onClick}
          style={{ x, y }}
          onPointerEnter={handleEnter}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => {
            setOrigin({ x: 50, y: 50 });
            setHovered(true);
          }}
          onBlur={() => setHovered(false)}
          className="group relative flex h-[140px] w-[140px] xl:h-[160px] xl:w-[160px] items-center justify-center overflow-hidden rounded-full bg-[#0066ff] text-[15px] xl:text-base tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--footer-bg)]"
        >
          {/* Fill grows from the entry point */}
          <motion.span
            aria-hidden
            className="pointer-events-none absolute h-[300%] w-[300%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--footer-fg)]"
            style={{ left: `${origin.x}%`, top: `${origin.y}%` }}
            initial={false}
            animate={reduced ? { opacity: hovered ? 1 : 0, scale: 1 } : { scale: hovered ? 1 : 0, opacity: 1 }}
            transition={{ duration: reduced ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <span
            className={`relative z-10 transition-colors duration-300 ${
              hovered ? "text-[var(--footer-bg)]" : "text-white"
            }`}
          >
            {label_}
          </span>
        </motion.a>
      </div>
    </>
  );
}
