import type { CSSProperties } from "react";

/** The hero and footer background: a fine white grid, 20px a cell, over the blue `gradients`. */
export const blueGrid = (...gradients: string[]): CSSProperties => ({
  backgroundImage: [
    "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px)",
    "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
    ...gradients,
  ].join(", "),
  backgroundSize: ["20px 20px", "20px 20px", ...gradients.map(() => "auto")].join(", "),
});

/** A lit square, two grid cells wide. Place it at multiples of 20px. */
export const LIT_SQUARE = "absolute ml-px mt-px h-[39px] w-[39px] bg-white/20";
