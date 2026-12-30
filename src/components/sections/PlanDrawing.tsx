// The drawing at the top of each plan. A service has one drawing in three layers: Basic shows
// the first, Pro adds the second, Enterprise adds the third.

const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const round = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
const line = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1}L${x2} ${y2}`;

// The Huga mark, traced from /images/logo/Logo2.png (600 x 650 units)
const MARK = [
  [[0, 80], [165, 0], [165, 325], [0, 245]],
  [[0, 407], [165, 326], [165, 650], [0, 570]],
  [[435, 0], [600, 80], [600, 245], [435, 325]],
  [[435, 326], [600, 407], [600, 570], [435, 650]],
  [[168, 326], [300, 260], [432, 326], [300, 395]],
];
export const mark = (x: number, y: number, scale: number) =>
  MARK.map((shape) => `M${shape.map(([px, py]) => `${(x + px * scale).toFixed(2)} ${(y + py * scale).toFixed(2)}`).join("L")}Z`).join("");

type Layer = { lines: string[]; solids: string[] };

// Same order as pricing.services in the dictionary. Drawn on a 240 x 180 sheet.
const DRAWINGS: Layer[][] = [
  // Logo: the mark, its construction, its applications
  [
    { lines: [], solids: [mark(78, 45, 0.14)] },
    {
      lines: [
        line(78, 28, 78, 153), line(101.1, 28, 101.1, 153), line(138.9, 28, 138.9, 153), line(162, 28, 162, 153),
        line(61, 45, 179, 45), line(61, 90.6, 179, 90.6), line(61, 136, 179, 136),
        line(78, 79.2, 162, 120.4), line(78, 102, 162, 60.8), line(78, 60.8, 162, 102), line(78, 120.4, 162, 79.2),
      ],
      solids: [],
    },
    {
      lines: [
        round(12, 14, 38, 38, 9), rect(190, 14, 38, 38), line(190, 27, 228, 27), line(190, 39, 228, 39),
        rect(8, 132, 46, 28), line(29, 150, 47, 150), line(29, 154, 41, 154),
        rect(194, 122, 32, 42), line(199, 140, 221, 140), line(199, 145, 221, 145), line(199, 150, 214, 150),
      ],
      solids: [mark(22.6, 23.9, 0.028), rect(190, 14, 38, 13), mark(14, 138, 0.014), mark(199, 127, 0.011)],
    },
  ],
  // UI UX: one screen, the flow around it, the components it is made of
  [
    {
      lines: [
        rect(88, 16, 64, 104), line(88, 28, 152, 28), rect(96, 36, 48, 32), line(96, 36, 144, 68), line(144, 36, 96, 68),
        line(96, 78, 144, 78), line(96, 86, 130, 86),
      ],
      solids: [round(96, 98, 32, 11, 5.5)],
    },
    {
      lines: [
        rect(14, 34, 46, 68), circle(37, 54, 8), line(24, 74, 50, 74), line(24, 82, 44, 82),
        line(60, 68, 88, 68), "M83 64l5 4l-5 4",
        line(152, 68, 180, 68), "M175 64l5 4l-5 4",
        rect(180, 34, 46, 68), line(188, 44, 210, 44), rect(188, 52, 30, 11), rect(188, 67, 30, 11), rect(188, 82, 30, 11),
      ],
      solids: [],
    },
    {
      lines: [
        line(14, 134, 226, 134), round(64, 148, 42, 16, 8), round(114, 148, 30, 16, 8), rect(152, 148, 50, 16),
        line(158, 152, 158, 160), circle(218, 156, 8),
      ],
      solids: [round(14, 148, 42, 16, 8), circle(136, 156, 5)],
    },
  ],
  // Website: one page, more pages, the system behind them
  [
    {
      lines: [
        rect(50, 28, 140, 92), line(50, 40, 190, 40), circle(57, 34, 1.8), circle(64, 34, 1.8), circle(71, 34, 1.8),
        line(62, 69, 112, 69), line(62, 76, 100, 76), rect(132, 52, 46, 42), line(132, 94, 178, 52), line(62, 108, 178, 108),
      ],
      solids: [rect(62, 52, 58, 8), round(62, 85, 28, 10, 5)],
    },
    { lines: ["M62 28V18H202V110H190", "M74 18V8H214V100H202"], solids: [] },
    {
      lines: [
        line(120, 120, 120, 144), "M60 144V134H180V144",
        "M48 150a12 4 0 0 1 24 0a12 4 0 0 1 -24 0v18a12 4 0 0 0 24 0v-18", circle(120, 152, 5), "M109 171a11 10 0 0 1 22 0Z",
        "M167 147v24h27",
      ],
      solids: [rect(172, 160, 4, 8), rect(179, 155, 4, 13), rect(186, 150, 4, 18)],
    },
  ],
  // Mobile App: one phone, both platforms, the dashboard behind them
  [
    {
      lines: [round(94, 14, 54, 108, 9), line(113, 21, 129, 21), rect(101, 30, 40, 36), line(101, 76, 141, 76), line(101, 84, 128, 84)],
      solids: [round(101, 99, 40, 13, 6.5)],
    },
    {
      lines: [
        round(160, 24, 50, 98, 6), circle(185, 31, 1.8), rect(167, 40, 36, 14), rect(167, 59, 36, 14), rect(167, 78, 36, 14), line(177, 114, 193, 114),
        round(28, 40, 56, 24, 6), line(48, 49, 76, 49), line(48, 55, 68, 55),
      ],
      solids: [circle(38, 52, 4)],
    },
    {
      lines: [
        line(121, 122, 121, 136), line(185, 122, 185, 136), rect(28, 136, 182, 38), line(66, 136, 66, 174),
        line(36, 146, 58, 146), line(36, 154, 58, 154), line(36, 162, 50, 162), "M76 165l18-11l16 6l20-15l18 8l16-9",
      ],
      solids: [round(176, 146, 26, 17, 2)],
    },
  ],
];

/** `drawn` starts the line animation (globals.css, .plan-drawing). */
export default function PlanDrawing({ service, plan, drawn }: { service: number; plan: number; drawn: boolean }) {
  const layers = DRAWINGS[service].slice(0, plan + 1);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 180"
      fill="none"
      data-drawn={drawn}
      className="plan-drawing h-full w-full [stroke-width:1.6] md:[stroke-width:1]"
    >
      {layers.map((layer, i) => (
        <g key={i} style={{ "--layer": i } as React.CSSProperties}>
          {layer.lines.map((d) => (
            <path key={d} d={d} pathLength={1} stroke="currentColor" />
          ))}
          {layer.solids.map((d) => (
            <path key={d} d={d} fill="currentColor" />
          ))}
        </g>
      ))}
    </svg>
  );
}
