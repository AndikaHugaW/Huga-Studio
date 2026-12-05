"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/** Live local time in Solo (WIB, GMT+7), ticking every second. */
export default function LocalClock({ label, className = "" }: { label: string; className?: string }) {
  // Empty on the server so the first client render matches; filled after mount
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    // Align ticks to the start of each second so the display never skips
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      tick();
      interval = setInterval(tick, 1000);
    }, 1000 - (Date.now() % 1000));
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, []);

  return (
    <span className={`tabular-nums ${className}`}>
      <span className="sr-only">{label}: </span>
      <time aria-live="off">{time ?? "--:--:--"}</time> WIB
    </span>
  );
}
