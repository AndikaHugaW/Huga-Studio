"use client";

import { forwardRef, useCallback, useEffect, useId, useImperativeHandle, useLayoutEffect, useRef } from "react";
import { animate, cubicBezier, useInView } from "framer-motion";
import { HUGA_LOGO } from "@/constants/hugaLogo";
import { cn } from "@/lib/utils";

// React warns about useLayoutEffect on the server
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const DRAW = cubicBezier(0.65, 0, 0.35, 1);
const SETTLE = cubicBezier(0.16, 1, 0.3, 1);

/** Every step in ms at speed 1. With `stagger`, the parts start that far apart and the last one ends on time. */
const TIMELINE = {
  dots: { from: 0, to: 400, stagger: 0, ease: DRAW },
  dashes: { from: 150, to: 750, stagger: 0, ease: DRAW },
  diagonals: { from: 150, to: 750, stagger: 0, ease: DRAW },
  circles: { from: 350, to: 1050, stagger: 70, ease: DRAW },
  lines: { from: 550, to: 1150, stagger: 0, ease: DRAW },
  frame: { from: 800, to: 1500, stagger: 0, ease: DRAW },
  nodes: { from: 1150, to: 1400, stagger: 0, ease: (p: number) => p },
  outline: { from: 1300, to: 1750, stagger: 60, ease: DRAW },
  fill: { from: 1600, to: 2200, stagger: 60, ease: SETTLE },
  dim: { from: 2200, to: 2700, stagger: 0, ease: SETTLE },
};
type Part = keyof typeof TIMELINE;
const TOTAL = Math.max(...Object.values(TIMELINE).map((step) => step.to));

const DIMMED = 0.35;
const STROKE = 0.75;
const FRAME_STROKE = 1.25;

// The 640 x 640 sheet, built from its middle
const C = 320;
const SOLID = [40, 200, 440, 600];
const DASHED = [150.3, 320, 489.7];
const NODES = [200, 440].flatMap((x) => [200, 440].map((y) => [x, y]));

const cross = (at: number) => `M${at} 0V640M0 ${at}H640`;
const circle = (r: number) => `M${C} ${C - r}A${r} ${r} 0 0 1 ${C} ${C + r}A${r} ${r} 0 0 1 ${C} ${C - r}`;
const CIRCLES = [120, 169.7, 240, 280].map(circle);
// Half lines, so that each one grows from the middle to its end
const HALF_LINES = SOLID.flatMap((at) => [`M${at} ${C}V0`, `M${at} ${C}V640`, `M${C} ${at}H0`, `M${C} ${at}H640`]);
const HALF_DIAGONALS = ["0 0", "640 640", "640 0", "0 640"].map((end) => `M${C} ${C}L${end}`);
const DASHED_PATH = DASHED.map(cross).join("");
const SOLID_PATH = [...SOLID.map(cross), "M0 0L640 640M640 0L0 640", ...CIRCLES].join("");

// An iOS-style frame, clockwise from the middle of the top edge. Each corner is one long curve that
// meets the diagonal where a 144 radius would.
const FRAME =
  "M320 0H450C591.3 0 640 48.7 640 190V450C640 591.3 591.3 640 450 640H190C48.7 640 0 591.3 0 450V190C0 48.7 48.7 0 190 0Z";

const PIECES = HUGA_LOGO.map(({ points, fillFrom }) => {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return { d: `M${points.join("L")}Z`, fillFrom, left, top, width: right - left, height: bottom - top };
});

/** A stroke drawn to `p`. A dash on a non-scaling stroke is measured in screen pixels, which would
    break pathLength, so the width is scaled by hand until the stroke is complete. */
function draw(el: SVGElement, p: number, scale: number) {
  const width = Number(el.dataset.width);
  const done = p >= 1;
  el.setAttribute("vector-effect", done ? "non-scaling-stroke" : "none");
  el.setAttribute("stroke-width", String(done ? width : width / scale));
  el.setAttribute("stroke-dasharray", done ? "none" : "1");
  el.setAttribute("stroke-dashoffset", String(1 - p));
  el.setAttribute("visibility", p > 0 ? "visible" : "hidden");
}

const PAINT: Record<Part, (el: SVGElement, p: number, scale: number, i: number, dimmed: number) => void> = {
  dots: (el, p) => el.setAttribute("r", String(p < 1 ? p * 700 : 2000)),
  dashes: (el, p) => {
    const side = el.dataset.axis === "x" ? "width" : "height";
    el.setAttribute(el.dataset.axis!, String(C - 330 * p));
    el.setAttribute(side, String(660 * p));
  },
  diagonals: draw,
  circles: draw,
  lines: draw,
  frame: draw,
  nodes: (el, p) => el.setAttribute("opacity", String(Math.sin(Math.PI * p))),
  outline: draw,
  fill: (el, p, _scale, i) => {
    const { fillFrom, left, top, width, height } = PIECES[i];
    const h = fillFrom === "center" ? height * p : height;
    el.setAttribute("width", String(width * p));
    el.setAttribute("height", String(h));
    el.setAttribute("x", String(fillFrom === "left" ? left : fillFrom === "right" ? left + width * (1 - p) : left + (width * (1 - p)) / 2));
    el.setAttribute("y", String(top + (height - h) / 2));
  },
  dim: (el, p, _scale, _i, dimmed) => el.style.setProperty("opacity", String(1 - (1 - dimmed) * p)),
};

export type GridLogoRevealHandle = {
  /** Plays from the start, also while it is still running. */
  replay: () => void;
};

export type GridLogoRevealProps = {
  /** Sizes and shapes the card. Colors: --grid-logo-bg, --grid-logo-line and --grid-logo-overlay. */
  className?: string;
  /** `manual` stays empty until `replay()` is called on the ref. */
  trigger?: "inView" | "mount" | "manual";
  /** With `inView`: play the first time only, or each time it comes back. */
  once?: boolean;
  /** 1 is 2.7 seconds, 0.25 is four times slower. Read when it starts to play. */
  speed?: number;
  /** Fade the grid back once the logo is filled. */
  dimGrid?: boolean;
  ariaLabel?: string;
  onComplete?: () => void;
};

/** A construction grid draws itself from the middle and the logo fills in along its lines. */
const GridLogoReveal = forwardRef<GridLogoRevealHandle, GridLogoRevealProps>(function GridLogoReveal(
  { className, trigger = "inView", once = true, speed = 1, dimGrid = true, ariaLabel = "Huga Studio logo", onComplete },
  ref
) {
  const id = useId().replace(/:/g, "");
  const root = useRef<HTMLDivElement>(null);
  const stop = useRef<() => void>(() => {});
  const inView = useInView(root, { once, amount: 0.4 });
  const options = useRef({ speed, dimGrid, onComplete });
  options.current = { speed, dimGrid, onComplete };

  /** Shows the drawing as it is `ms` into the timeline. */
  const show = useCallback((ms: number) => {
    const card = root.current;
    const svg = card?.querySelector("svg");
    if (!card || !svg) return;
    const scale = Math.min(svg.clientWidth, svg.clientHeight) / 640 || 1;
    for (const [part, { from, to, stagger, ease }] of Object.entries(TIMELINE)) {
      const els = svg.querySelectorAll<SVGElement>(`[data-part="${part}"]`);
      const length = to - from - stagger * (els.length - 1);
      els.forEach((el, i) => {
        const p = Math.min(Math.max((ms - from - i * stagger) / length, 0), 1);
        PAINT[part as Part](el, p === 1 ? 1 : ease(p), scale, i, options.current.dimGrid ? DIMMED : 1);
      });
    }
    card.toggleAttribute("data-done", ms >= TOTAL);
  }, []);

  const replay = useCallback(() => {
    stop.current();
    const finish = () => {
      show(TOTAL);
      options.current.onComplete?.();
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    show(0);
    const controls = animate(0, TOTAL, {
      ease: "linear",
      duration: TOTAL / 1000 / options.current.speed,
      onUpdate: show,
      onComplete: finish,
    });
    stop.current = () => controls.stop();
  }, [show]);

  useImperativeHandle(ref, () => ({ replay }), [replay]);

  // The server sends the finished drawing, for visitors without JavaScript. Empty it before it is seen.
  useIsomorphicLayoutEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    show(still ? TOTAL : 0);
    root.current?.setAttribute("data-ready", "");
    return () => stop.current();
  }, [show]);

  const start = trigger === "mount" || (trigger === "inView" && inView);
  useEffect(() => {
    if (start) replay();
  }, [start, replay]);

  const stroke = { pathLength: 1, strokeWidth: STROKE, "data-width": STROKE, vectorEffect: "non-scaling-stroke" };
  const dashed = { d: DASHED_PATH, strokeWidth: STROKE, strokeDasharray: "0 3.5", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" } as const;

  return (
    <div
      ref={root}
      role="img"
      aria-label={ariaLabel}
      className={cn(
        "group/grid-logo relative aspect-[326/238] w-full overflow-hidden rounded-[24px] bg-[var(--grid-logo-bg,#495AF9)] text-[color:var(--grid-logo-line,#fff)]",
        className
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 640 640"
        fill="none"
        stroke="currentColor"
        className="absolute left-[6%] top-[6%] h-[88%] w-[88%] overflow-visible [@media(scripting:enabled)_and_(prefers-reduced-motion:no-preference)]:group-[:not([data-ready])]/grid-logo:opacity-0"
      >
        <defs>
          <pattern id={`${id}dots`} x="-20" y="-20" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="2.4" fill="currentColor" stroke="none" />
          </pattern>
          <clipPath id={`${id}reach`}>
            <circle data-part="dots" cx={C} cy={C} r="2000" />
          </clipPath>
          <clipPath id={`${id}across`}>
            <rect data-part="dashes" data-axis="x" x="-10" y="-10" width="660" height="660" />
          </clipPath>
          <clipPath id={`${id}down`}>
            <rect data-part="dashes" data-axis="y" x="-10" y="-10" width="660" height="660" />
          </clipPath>
          {PIECES.map(({ d }, n) => (
            <clipPath key={d} id={`${id}shape${n}`}>
              <path d={d} />
            </clipPath>
          ))}
          {PIECES.map(({ d, left, top, width, height }, n) => (
            <clipPath key={d} id={`${id}fill${n}`}>
              <rect data-part="fill" x={left} y={top} width={width} height={height} />
            </clipPath>
          ))}
        </defs>

        <g
          data-part="dim"
          style={{ opacity: dimGrid ? DIMMED : 1 }}
          className="group-data-[done]/grid-logo:transition-opacity group-data-[done]/grid-logo:duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-[&[data-done]:hover]/grid-logo:!opacity-100"
        >
          <rect x="-1000" y="-1000" width="2640" height="2640" stroke="none" fill={`url(#${id}dots)`} clipPath={`url(#${id}reach)`} />
          <path {...dashed} d={DASHED.map((at) => `M0 ${at}H640`).join("")} clipPath={`url(#${id}across)`} />
          <path {...dashed} d={DASHED.map((at) => `M${at} 0V640`).join("")} clipPath={`url(#${id}down)`} />
          {HALF_DIAGONALS.map((d) => <path key={d} data-part="diagonals" d={d} {...stroke} />)}
          {CIRCLES.map((d) => <path key={d} data-part="circles" d={d} {...stroke} />)}
          {HALF_LINES.map((d) => <path key={d} data-part="lines" d={d} {...stroke} />)}
          <path data-part="frame" d={FRAME} {...stroke} strokeWidth={FRAME_STROKE} data-width={FRAME_STROKE} />
          {NODES.map(([x, y]) => (
            <circle key={`${x} ${y}`} data-part="nodes" cx={x} cy={y} r="9" fill="currentColor" stroke="none" opacity="0" />
          ))}
        </g>

        {PIECES.map(({ d }, n) => (
          <g key={d} clipPath={`url(#${id}shape${n})`}>
            {/* Twice the width, as the shape hides its outer half: the outline never grows the logo */}
            <path data-part="outline" d={d} {...stroke} strokeWidth={STROKE * 2} data-width={STROKE * 2} />
            <g clipPath={`url(#${id}fill${n})`}>
              <path d={d} fill="currentColor" stroke="none" />
              <g stroke="var(--grid-logo-overlay, #A9B3FF)">
                <path d={SOLID_PATH} strokeWidth={STROKE} vectorEffect="non-scaling-stroke" />
                <path {...dashed} />
              </g>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
});

export default GridLogoReveal;
