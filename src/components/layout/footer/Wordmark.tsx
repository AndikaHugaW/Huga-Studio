import { letter } from "@/lib/hugaLetters";

const COLUMNS: Record<number, string> = { 4: "grid-cols-4", 6: "grid-cols-6" };

/** One line of the wordmark: a letter in each cell, across the full width. They rise in one by one
    when `show` turns true, and turn black under the pointer. */
export default function Wordmark({ text, show }: { text: "HUGA" | "STUDIO"; show: boolean }) {
  return (
    <div aria-hidden="true" className={`grid ${COLUMNS[text.length]}`}>
      {[...text].map((char, i) => (
        <div key={i} className="group flex aspect-[473/565] items-center justify-center overflow-hidden border-l border-t border-[color:var(--footer-line)]">
          <svg
            viewBox={`0 0 ${letter(char).width} 430`}
            className={`h-[76%] w-auto transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none ${
              show ? "" : "translate-y-[118%] motion-reduce:opacity-0"
            }`}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <path
              d={letter(char).d}
              fillRule="evenodd"
              className="fill-current transition-colors duration-300 group-hover:text-neutral-950"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
