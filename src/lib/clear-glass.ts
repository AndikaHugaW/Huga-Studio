import type { CSSProperties } from "react";
import type { GlassShape } from "@zakisheriff/liquid-glass";

// Clear liquid glass for everything you can press on the blue hero: the active navbar pill sets the look
export const clearGlassShape: GlassShape = { kind: "surface", bezel: 12, thickness: 18 };

export const clearGlass = {
  "--lg-glass-fill": "rgb(255 255 255 / 0.2)",
  "--lg-glass-shadow": "none",
  "--lg-edge": "rgb(255 255 255 / 0.45)",
} as CSSProperties;

// Over the photo: the same glass with a grey fill, so white labels stay readable on skin
export const clearGlassOnPhoto = {
  ...clearGlass,
  "--lg-glass-fill": "rgb(98 98 98 / 0.52)",
  "--lg-glass-blur": "10px",
  "--lg-saturate": "1.3",
} as CSSProperties;
