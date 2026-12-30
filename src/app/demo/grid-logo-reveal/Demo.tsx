"use client";

import { useEffect, useRef, useState } from "react";
import GridLogoReveal, { type GridLogoRevealHandle } from "@/components/ui/GridLogoReveal";

const BUTTON = "h-11 rounded-full px-5 text-base font-medium outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#495AF9]";

export default function Demo() {
  const first = useRef<GridLogoRevealHandle>(null);
  const second = useRef<GridLogoRevealHandle>(null);
  const [speed, setSpeed] = useState(1);
  const [plays, setPlays] = useState(0);
  const [finished, setFinished] = useState(0);

  // After the render, so that both cards already have the new speed
  useEffect(() => {
    if (!plays) return;
    first.current?.replay();
    second.current?.replay();
  }, [plays]);

  const play = (next: number) => {
    setSpeed(next);
    setPlays((n) => n + 1);
  };

  return (
    <main className="min-h-screen bg-white px-4 py-10 font-satoshi text-neutral-950 md:px-10">
      <h1 className="text-2xl font-medium">GridLogoReveal</h1>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => play(speed)} className={`${BUTTON} bg-neutral-950 text-white`}>
          Replay
        </button>
        {[1, 0.25].map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={speed === value}
            onClick={() => play(value)}
            className={`${BUTTON} bg-neutral-100 aria-pressed:bg-[#495AF9] aria-pressed:text-white`}
          >
            {value}x
          </button>
        ))}
        <p role="status" className="ml-2 text-base text-neutral-600">
          Selesai diputar: {finished}
        </p>
      </div>
      <div className="mt-8 grid max-w-[1100px] items-start gap-6 md:grid-cols-[2fr_1fr]">
        <GridLogoReveal ref={first} speed={speed} onComplete={() => setFinished((n) => n + 1)} />
        <GridLogoReveal
          ref={second}
          speed={speed}
          dimGrid={false}
          ariaLabel="Huga Studio logo, grid at full strength"
          className="max-w-[326px] [--grid-logo-bg:#0a0a0a] [--grid-logo-overlay:#8a8a8a]"
        />
      </div>
    </main>
  );
}
