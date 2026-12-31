"use client";

import { cn } from "@/lib/utils";
import React from "react";

const DURATION = { fast: "20s", normal: "60s", slow: "80s" };
// The animation shifts the list by half its width, so half of the copies must fill the screen
const COPIES = 4;

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: {
    name: string;
    logo: string;
    ext?: string;
    /** Width-described candidates, for a logo much larger than its slot */
    srcSet?: string;
    sizeClass?: string;
    /** Draws a coloured logo in black */
    black?: boolean;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  return (
    <div className="flex justify-center items-center w-full">
      <div
        className={cn(
          "scroller relative z-20 overflow-hidden w-full [mask-image:linear-gradient(to_right,transparent,white_2%,white_98%,transparent)]",
          className
        )}
        style={
          {
            "--animation-direction": direction === "left" ? "forwards" : "reverse",
            "--animation-duration": DURATION[speed],
          } as React.CSSProperties
        }
      >
        <ul
          className={cn(
            "flex w-max animate-scroll flex-nowrap gap-[var(--marquee-gap)] [--marquee-gap:2rem] md:[--marquee-gap:3rem] lg:[--marquee-gap:4rem]",
            pauseOnHover && "hover:[animation-play-state:paused]"
          )}
        >
          {Array.from({ length: COPIES }, () => items).flat().map((item, idx) => (
            <li
              className="relative flex-shrink-0"
              key={`${item.name}-${idx}`}
            >
              {item.logo && (
                <div className="group bg-white hover:bg-[#0066ff] rounded-lg px-10 md:px-12 lg:px-14 py-10 md:py-12 lg:py-16 shadow-sm hover:shadow-md hover:shadow-[#0066ff]/20 transition-all duration-300 flex items-center justify-center w-[240px] md:w-[280px] lg:w-[320px] h-[140px] md:h-[160px] lg:h-[180px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/companies/${item.logo}.${item.ext || 'webp'}`}
                    srcSet={item.srcSet}
                    sizes={item.srcSet && "(min-width: 1024px) 208px, (min-width: 768px) 176px, 160px"}
                    alt={item.name}
                    fetchPriority="low"
                    className={`${item.sizeClass || 'w-40 h-40 md:w-44 md:h-44 lg:w-52 lg:h-52'} ${item.black ? 'brightness-0' : ''} object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert`}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

