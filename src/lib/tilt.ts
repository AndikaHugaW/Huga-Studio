import type { PointerEvent } from "react";

// For a flat wrapper around one .tilt-card (globals.css). The wrapper takes the pointer and only
// the card inside it leans, so the edge never slips out from under the pointer.

/** Written straight to the DOM, so moving the pointer re-renders nothing. Mouse only: on touch the
    card would tilt while scrolling. */
export const tilt = (max: number) => (e: PointerEvent<HTMLElement>) => {
  const card = e.currentTarget.firstElementChild as HTMLElement | null;
  if (!card || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width;
  const y = (e.clientY - box.top) / box.height;
  card.dataset.tilting = "";
  card.style.setProperty("--tilt-x", `${(0.5 - y) * 2 * max}deg`);
  card.style.setProperty("--tilt-y", `${(x - 0.5) * 2 * max}deg`);
  card.style.setProperty("--glare-x", `${x * 100}%`);
  card.style.setProperty("--glare-y", `${y * 100}%`);
};

export const settle = (e: PointerEvent<HTMLElement>) => {
  const card = e.currentTarget.firstElementChild as HTMLElement | null;
  if (!card) return;
  delete card.dataset.tilting;
  card.style.removeProperty("--tilt-x");
  card.style.removeProperty("--tilt-y");
};
