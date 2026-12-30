type Point = [x: number, y: number, round?: number];

// Letters drawn for this footer, 430 units tall: bars 80 wide and 73 high with soft corners. Some
// parts only touch at a corner (the same point twice in one outline), which leaves a thin neck.
const GLYPHS: Record<string, { width: number; outlines: Point[][] }> = {
  H: {
    width: 360,
    outlines: [
      [[0, 0], [80, 0], [80, 178], [280, 178], [280, 0], [360, 0], [360, 178], [280, 178], [280, 251], [360, 251], [360, 430], [280, 430], [280, 251], [80, 251], [80, 430], [0, 430]],
    ],
  },
  U: {
    width: 360,
    outlines: [
      [[0, 0], [80, 0], [80, 357], [280, 357], [280, 0], [360, 0], [360, 357, 54], [280, 357], [280, 430, 54], [105, 430, 30], [0, 325, 30]],
    ],
  },
  G: {
    width: 370,
    outlines: [
      [[90, 0, 54], [360, 0], [360, 73], [90, 73], [90, 357], [290, 357], [290, 268], [195, 268], [195, 195], [370, 195], [370, 430, 65], [115, 430, 30], [10, 325, 30], [10, 73, 54], [90, 73]],
    ],
  },
  A: {
    width: 406,
    outlines: [
      [[167, 0], [295, 0, 75], [406, 350, 30], [406, 430], [326, 430], [326, 350, 30], [240, 73], [167, 73], [80, 350, 30], [80, 430], [0, 430], [0, 350, 30], [86, 73], [167, 73]],
    ],
  },
  S: {
    width: 388,
    outlines: [
      [[98, 0, 54], [388, 0], [388, 73], [98, 73], [98, 240], [18, 240], [18, 73, 54], [98, 73]],
      [[290, 190], [370, 190], [370, 357, 54], [290, 357], [290, 430, 54], [0, 430], [0, 357], [290, 357]],
    ],
  },
  T: {
    width: 360,
    outlines: [[[0, 0], [360, 0], [360, 73], [220, 73], [220, 430], [140, 430], [140, 73], [0, 73]]],
  },
  D: {
    width: 360,
    outlines: [
      [[0, 0], [360, 0, 90], [360, 325, 30], [255, 430, 30], [0, 430]],
      [[80, 73], [280, 73], [280, 357], [80, 357]],
    ],
  },
  I: {
    width: 260,
    outlines: [[[0, 0], [260, 0], [260, 73], [170, 73], [170, 357], [260, 357], [260, 430], [0, 430], [0, 357], [90, 357], [90, 73], [0, 73]]],
  },
  O: {
    width: 360,
    outlines: [
      [[80, 0, 54], [360, 0, 65], [360, 357, 54], [280, 357], [280, 430, 54], [0, 430, 65], [0, 73, 54], [80, 73]],
      [[80, 73], [280, 73], [280, 357], [80, 357]],
    ],
  },
};

/** The outline with each corner bent from `round` before it to `round` after it. */
const outline = (points: Point[]) =>
  points
    .map(([x, y, round = 18], i) => {
      const towards = ([px, py]: Point) => {
        const length = Math.hypot(px - x, py - y);
        const share = round / length;
        return `${(x + (px - x) * share).toFixed(1)} ${(y + (py - y) * share).toFixed(1)}`;
      };
      const before = towards(points[(i || points.length) - 1]);
      return `${i ? "L" : "M"}${before}Q${x} ${y} ${towards(points[(i + 1) % points.length])}`;
    })
    .join("") + "Z";

const COLUMNS: Record<number, string> = { 4: "grid-cols-4", 6: "grid-cols-6" };

/** One line of the wordmark: a letter in each cell, across the full width. They rise in one by one
    when `show` turns true, and turn blue under the pointer. */
export default function Wordmark({ text, show }: { text: "HUGA" | "STUDIO"; show: boolean }) {
  return (
    <div aria-hidden="true" className={`grid gap-px border-t border-[color:var(--footer-line)] bg-[var(--footer-line)] ${COLUMNS[text.length]}`}>
      {[...text].map((letter, i) => (
        <div key={i} className="group flex aspect-[473/565] items-center justify-center overflow-hidden bg-[var(--footer-bg)]">
          <svg
            viewBox={`0 0 ${GLYPHS[letter].width} 430`}
            className={`h-[76%] w-auto transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none ${
              show ? "" : "translate-y-[118%] motion-reduce:opacity-0"
            }`}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <path
              d={GLYPHS[letter].outlines.map(outline).join("")}
              fillRule="evenodd"
              className="fill-current transition-colors duration-300 group-hover:text-[#0066ff]"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
