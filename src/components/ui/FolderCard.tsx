"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Both panels are drawn on a 340 x 272 folder. Only the back one has a tab
const BACK =
  "M0 22A22 22 0 0 1 22 0L112 0C142 0 146 34 176 34L318 34A22 22 0 0 1 340 56L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z";
const FRONT =
  "M0 22A22 22 0 0 1 22 0L318 0A22 22 0 0 1 340 22L340 176A22 22 0 0 1 318 198L22 198A22 22 0 0 1 0 176Z";

/** A blue folder. On hover, tap or Enter its three pictures rise out and line up side by side. */
export default function FolderCard({
  label,
  meta,
  files,
  onFileSelect,
}: {
  label: string;
  meta: string;
  files: { name: string; image: string }[];
  onFileSelect: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false); // opened by a tap, a click or the keyboard
  const open = hovered || pinned;

  useEffect(() => {
    if (!open) return;
    const close = () => {
      setPinned(false);
      setHovered(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && close();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div
      ref={root}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="relative aspect-[340/272] w-full"
    >
      <svg viewBox="0 0 340 272" aria-hidden="true" className="absolute inset-0 h-full w-full drop-shadow-[0_16px_18px_rgb(0_60_160/0.22)]">
        <defs>
          <linearGradient id="folder-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f7bff" />
            <stop offset="0.45" stopColor="#0050d6" />
          </linearGradient>
        </defs>
        <path d={BACK} fill="url(#folder-back)" />
      </svg>

      <button
        type="button"
        aria-expanded={open}
        aria-label={`${label}, ${meta}`}
        onClick={() => setPinned((p) => !p)}
        className="group absolute z-10 inset-x-0 bottom-0 aspect-[340/198] origin-bottom text-left text-white outline-none transition-transform duration-[600ms] ease-[cubic-bezier(0.34,1.3,0.5,1)] motion-reduce:transition-none"
        style={{ transform: `perspective(760px) rotateX(${open ? -20 : 0}deg)` }}
      >
        <svg viewBox="0 0 340 198" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id="folder-front" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5aa6ff" />
              <stop offset="0.6" stopColor="#0f70ff" />
              <stop offset="1" stopColor="#0066ff" />
            </linearGradient>
            <linearGradient id="folder-edge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
              <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={FRONT} fill="url(#folder-front)" stroke="url(#folder-edge)" strokeWidth="1.5" />
          <path d={FRONT} fill="none" stroke="#fff" strokeWidth="4" className="opacity-0 group-focus-visible:opacity-100" />
        </svg>
        <span className="absolute bottom-[14%] left-[8%] leading-tight">
          <span className="block text-base font-medium leading-tight">{label}</span>
          <span className="block text-sm leading-tight">{meta}</span>
        </span>
      </button>

      {/* After the front panel for the Tab order, behind it on screen. Covers the gaps between the
          pictures too, so the folder stays open while the pointer crosses them */}
      <ul aria-hidden={!open} className={`absolute inset-x-0 -top-[13%] bottom-[60%] ${open ? "" : "pointer-events-none"}`}>
        {files.map(({ name, image }, n) => (
          <li
            key={name}
            className="absolute top-0 aspect-[104/170] w-[31%] transition-transform duration-[600ms] ease-[cubic-bezier(0.34,1.3,0.5,1)] motion-reduce:transition-none"
            style={{
              left: `${1.5 + n * 33}%`,
              // Closed: stacked in the middle, behind the front panel
              transform: open ? "none" : `translate(${(1 - n) * 106.5}%, 75%) scale(0.8)`,
              transitionDelay: open ? `${n * 50}ms` : "0ms",
            }}
          >
            <button
              type="button"
              tabIndex={open ? 0 : -1}
              aria-label={`${label}, ${name}`}
              onClick={onFileSelect}
              className="relative block h-full w-full overflow-hidden rounded-[10px] bg-neutral-200 shadow-[0_0_0_2px_#fff,0_4px_12px_-4px_rgb(0_0_0/0.4)] outline-none transition-transform duration-300 hover:-translate-y-1.5 focus-visible:-translate-y-1.5 focus-visible:ring-4 focus-visible:ring-[#0066ff] lg:rounded-[12px]"
            >
              <Image src={image} alt="" fill sizes="120px" className="object-cover object-top" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
