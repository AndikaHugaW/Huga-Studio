// The machines at the top of each plan, drawn with the isometric kit (lib/iso-kit.ts). A service has
// one machine that grows: Basic is the first station, Pro adds the second, Enterprise the third.
// World units: x runs right, y toward the viewer, z up. Parts are painted back to front.
import * as k from "@/lib/iso-kit";
import type { Plane, Point3, Tone } from "@/lib/iso-kit";

export const WIDTH = 480;
export const HEIGHT = 350;

// The Huga mark, traced from /images/logo/Logo2.png (600 x 650 units). In this order each piece is
// painted after the ones behind it.
const TL: Plane[] = [[0, 80], [165, 0], [165, 325], [0, 245]];
const BL: Plane[] = [[0, 407], [165, 326], [165, 650], [0, 570]];
const TR: Plane[] = [[435, 0], [600, 80], [600, 245], [435, 325]];
const BR: Plane[] = [[435, 326], [600, 407], [600, 570], [435, 650]];
const CORE: Plane[] = [[168, 326], [300, 260], [432, 326], [300, 395]];
export const MARK = [TL, BL, CORE, TR, BR];

type Box = { r?: number; tone?: Tone; bevel?: number; ink?: boolean; crease?: Tone | "none"; inner?: string };

const INK = "plan-ink";
const inkShape = (d: string) => `<path class="plan-solid" d="${d}"/>`;

/** A rounded rectangle on an upright face, where x runs right and z up. */
const pane = (x: number, z: number, w: number, h: number, r = 0) => {
  const line = `M${x + r} ${-(z + h)}h${w - 2 * r}`;
  if (!r) return `${line}v${h}h${-w}Z`;
  const turn = (dx: number, dy: number) => `a${r} ${r} 0 0 1 ${dx} ${dy}`;
  return `${line}${turn(r, r)}v${h - 2 * r}${turn(-r, r)}h${2 * r - w}${turn(-r, -r)}v${2 * r - h}${turn(r, -r)}Z`;
};
const rule = (x: number, z: number, w: number) => `M${x} ${-z}h${w}`;
const disc = (x: number, z: number, r: number) => `M${x - r} ${-z}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;

function sceneOf(points: Point3[], azimuth: number, elevation = 30) {
  const P = k.fitProjection(points, WIDTH, HEIGHT, { pad: 7, azimuth, elevation });
  const at = (point: Point3) => k.iso(point, P);
  const line = (d: string, tone: Tone = "lo") => k.lineSvg(d, { tone });
  const dots = (list: Point3[], size = 0.9, tone: Tone = "mid") => k.dotsSvg(list.map(at), { size, tone });

  const solid = (paths: k.SolidPaths, { tone = "mid", crease = "faint", ink, inner }: Box) =>
    k.solidSvg(paths, { tone, crease, inner, className: ink ? INK : undefined });
  const box = (x: number, y: number, z: number, w: number, d: number, h: number, style: Box = {}) =>
    solid(k.slabOf({ x, y, w, d, r: style.r ?? 1 }, z, h, P, (style.r ?? 1) > 2 ? 6 : 2, style.bevel), style);
  const cyl = (x: number, y: number, z: number, r: number, h: number, style: Box = {}) =>
    solid(k.cylinder(x, y, r, z, h, P, r > 10 ? 48 : 24, style.bevel), style);
  const knob = (x: number, y: number, z: number, r: number, h: number) =>
    cyl(x, y, z, r, h, { inner: line(k.knurl(x, y, r, z, z + h, Math.round(r * 5), P)) }) + line(k.lineOnTop([x, y], [x + r, y], z + h, P), "hi");
  /** Seam rings on a cylinder, passed as its `inner` so they end under its outline. */
  const bands = (x: number, y: number, r: number, ...heights: number[]) => line(heights.map((z) => k.sideArc(x, y, r, z, P)).join(""));
  const outline = (x: number, y: number, z: number, w: number, d: number, r = 1, tone: Tone = "lo") =>
    line(k.planOutline({ x, y, w, d, r }, z, P, 3), tone);

  /** Flat drawing on the upright face at depth y, in (x, z). */
  const face = (y: number, body: string) => `<g transform="${k.sideMatrix([0, y], 0, P, "left")}">${body}</g>`;

  /** An upright board with a rounded outline: a screen, a phone, a page. Its front is at y + t. */
  const board = (x: number, z: number, w: number, h: number, y: number, t: number, r: number, tone: Tone = "hi") => {
    const { sinA, cosA, sinE, cosE } = k.cameraOf(P);
    const ring = k.roundedPlan({ x, y: z, w, d: h, r }, 6);
    const front = ring.map(([u, v]) => at([u, y + t, v]));
    const back = ring.map(([u, v]) => at([u, y, v]));
    const tops: string[] = [];
    const sides: string[] = [];
    const rim: k.Flat[] = [];
    const ends: string[] = [];
    // Starts at the bottom right corner and runs up the right side, so the visible run is unbroken
    const start = ring.length - 7;
    const seen = ring.map(([ax, az], i) => {
      const [bx, bz] = ring[(i + 1) % ring.length];
      const [nx, nz] = [bz - az, ax - bx];
      return { nx, nz, on: nx * cosA * cosE + nz * sinE > 1e-6 };
    });
    for (let step = 0; step < ring.length; step++) {
      const i = (start + step) % ring.length;
      const j = (i + 1) % ring.length;
      if (!seen[i].on) continue;
      (seen[i].nz > seen[i].nx ? tops : sides).push(k.pathOf([front[i], front[j], back[j], back[i]], true));
      if (!seen[(i + ring.length - 1) % ring.length].on) {
        rim.push(back[i]);
        ends.push(k.pathOf([front[i], back[i]]));
      }
      rim.push(back[j]);
      if (!seen[j].on) ends.push(k.pathOf([front[j], back[j]]));
    }
    return (
      `<g class="iso-solid"><path class="iso-shade plan-seal" data-shade="${sinA > 0.9 ? 1 : 0}" d="${sides.join("")}"/>` +
      `<path class="iso-top plan-seal" d="${tops.join("")}"/><path class="iso-shade" data-shade="3" d="${k.pathOf(front, true)}"/>` +
      `<path class="iso-line" data-tone="${tone}" d="${k.pathOf(rim)}${ends.join("")}${k.pathOf(front, true)}"/></g>`
    );
  };

  /** Half a ball standing on z. */
  const dome = (x: number, y: number, z: number, r: number) => {
    const [cx, cy] = at([x, y, z]);
    const { sinE, cosE } = k.cameraOf(P);
    const R = Math.abs(at([x, y, z + r])[1] - cy) / cosE;
    const flat = R * sinE;
    const f = (n: number) => n.toFixed(1);
    const edge = `M${f(cx - R)} ${f(cy)}A${f(R)} ${f(R)} 0 0 1 ${f(cx + R)} ${f(cy)}A${f(R)} ${f(flat)} 0 0 1 ${f(cx - R)} ${f(cy)}Z`;
    const shade = `M${f(cx + R)} ${f(cy)}A${f(R)} ${f(R)} 0 0 0 ${f(cx + R * 0.5)} ${f(cy - R * 0.866)}Q${f(cx + R * 0.75)} ${f(cy)} ${f(cx)} ${f(cy + flat)}A${f(R)} ${f(flat)} 0 0 0 ${f(cx + R)} ${f(cy)}Z`;
    return `<g class="iso-solid"><path class="iso-top" d="${edge}"/><path class="iso-shade" data-shade="1" d="${shade}"/><path class="iso-line" data-tone="hi" d="${edge}"/></g>`;
  };

  /** Parts that slide by this much before the drawing comes into view and while the card is hovered. */
  const move = (by: Point3, body: string) => {
    const [dx, dy] = k.axisVector(P, by);
    return `<g class="plan-move" style="--move:translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)">${body}</g>`;
  };

  const markOn = (x: number, y: number, z: number, scale: number) =>
    inkShape(MARK.map((shape) => k.onTop(shape.map(([u, v]) => [x + u * scale, y + v * scale]), z, P, true)).join(""));

  /** The base plate: feet, rounded slab, groove, corner screws. Its top is z = 0. */
  const bench = (x: number, y: number, w: number, d: number) => {
    const plan = { x, y, w, d, r: 9 };
    const feet = k.corners(plan, 18).sort((a, b) => k.depthOf([...a, 0], P) - k.depthOf([...b, 0], P));
    const screws = k.corners(plan, 10);
    return (
      `<path class="iso-halo" d="${k.slabOf(plan, -15, 10, P).fill}"/>` +
      feet.map(([fx, fy]) => cyl(fx, fy, -15, 7, 2, { tone: "lo" }) + cyl(fx, fy, -13, 5, 3)).join("") +
      solid(k.slabOf(plan, -10, 10, P, 8, 1.6), { tone: "hi" }) +
      line(k.planOutline(k.insetPlan(plan, 4.5), 0, P)) +
      line(screws.map(([sx, sy]) => k.ring(sx, sy, 2.4, 0, P, 16)).join("")) +
      dots(screws.map(([sx, sy]) => [sx, sy, 0]), 0.7)
    );
  };
  const ruler = (x: number, y: number, length: number, axis: "x" | "y", z = 0) => {
    const along = axis === "x";
    const ticks = k.topTicks((along ? x : y) + 4, (along ? x : y) + length - 4, 4, 5, along ? y : x, z + 1, [2.6, 4.6], P, axis);
    return box(x, y, z, along ? length : 7, along ? 7 : length, 1, { r: 0, tone: "lo", crease: "none" }) + line(ticks.minor) + line(ticks.major, "mid");
  };

  return { P, at, line, dots, solid, box, cyl, knob, bands, outline, face, board, dome, move, markOn, bench, ruler };
}

const benchPoints = (x: number, y: number, w: number, d: number, top = 0) => k.boxCorners({ x, y, w, d, r: 0 }, -15, top);

/** Logo: a flatbed cutter with the finished mark. Pro: its construction grid, inks and guidelines
 *  book. Enterprise: letterhead, business cards and app icons. */
function logo(plan: number) {
  const [x, y, w, d] = [-92, -84, [184, 284, 284][plan], [168, 168, 248][plan]];
  const s = sceneOf([...benchPoints(x, y, w, d), ...k.boxCorners({ x: -84, y: -72, w: 168, d: 10, r: 0 }, 0, 52)], 66, 44);
  const out = [s.bench(x, y, w, d)];
  const BED = 5;
  const SCALE = 0.142;
  const [mx, my] = [-300 * SCALE, 16 - 325 * SCALE];

  out.push(s.box(-58, -52, 0, 116, 126, BED, { r: 3, bevel: 1, tone: "hi" }));
  if (plan >= 1) {
    const xs = [0, 165, 435, 600].map((u) => mx + u * SCALE);
    const ys = [0, 80, 245, 325, 407, 570, 650].map((v) => my + v * SCALE);
    out.push(s.line([...xs.map((u) => k.lineOnTop([u, -52], [u, 74], BED, s.P)), ...ys.map((v) => k.lineOnTop([-58, v], [58, v], BED, s.P))].join(""), "mid"));
    out.push(s.ruler(-58, 74, 116, "x"), s.ruler(58, -52, 126, "y"));
  } else {
    out.push(s.outline(-53, -47, BED, 106, 116, 2, "faint"));
  }
  out.push(s.box(-79, -72, 0, 12, 146, 5, { tone: "mid" }), s.dots([-60, -20, 20, 62].map((v) => [-73, v, 5])));
  out.push(
    MARK.map((shape) => {
      const ring = shape.map(([u, v]): Plane => [mx + u * SCALE, my + v * SCALE]);
      return s.solid(k.extrude(ring, BED, 13, s.P), { ink: true, tone: "hi" });
    }).join(""),
  );
  out.push(s.box(67, -72, 0, 12, 146, 5, { tone: "mid" }), s.dots([-60, -20, 20, 62].map((v) => [73, v, 5])));

  // The gantry rides both rails; the bridge clears the mark, so it can be painted over it
  const threads = Array.from({ length: 21 }, (_, i) => k.segment([-60 + i * 6, -56, 33], [-57 + i * 6, -56, 41], s.P)).join("");
  out.push(
    s.move(
      [0, 46, 0],
      [
        s.box(-82, -70, 5, 18, 18, 24, { r: 2, bevel: 0.8 }),
        s.box(64, -70, 5, 18, 18, 24, { r: 2, bevel: 0.8 }),
        s.box(-84, -68, 29, 168, 12, 16, { r: 0, bevel: 0.8, tone: "hi", inner: s.line(k.segment([-84, -56, 33], [84, -56, 33], s.P) + k.segment([-84, -56, 41], [84, -56, 41], s.P)) }),
        s.line(threads, "faint"),
        s.cyl(-72, -62, 45, 6, 8),
        s.knob(-72, -62, 53, 4, 4),
        s.dots([[72, -62, 45], [78, -62, 45], [60, -62, 45]]),
        s.cyl(0, -49, 19, 1.8, 6, { tone: "hi", ink: true }),
        s.cyl(0, -49, 24, 4.5, 6),
        s.box(-13, -56, 28, 26, 14, 22, { r: 2, bevel: 0.8, tone: "hi" }),
        s.cyl(0, -49, 50, 5, 9, { inner: s.bands(0, -49, 5, 53, 56) }),
        s.dots([[-9, -46, 50], [9, -46, 50], [-9, -52, 50], [9, -52, 50]], 0.7),
      ].join(""),
    ),
  );

  if (plan >= 1) {
    // Brand inks, then the guidelines book
    for (const [jx, jy, ink] of [[118, -56, 0], [118, -24, 0], [150, -56, 0], [150, -24, 1]] as const) {
      out.push(s.cyl(jx, jy, 0, 12, 18, { tone: "hi", inner: s.bands(jx, jy, 12, 4, 13) }));
      out.push(s.cyl(jx, jy, 18, 9, 3), s.cyl(jx, jy, 21, 11, 6, { ink: ink === 1, tone: "hi", inner: s.line(k.knurl(jx, jy, 11, 21, 27, 36, s.P)) }));
    }
    out.push(s.box(104, 6, 0, 66, 66, 2.5, { r: 2, tone: "hi" }));
    const pages = [4.5, 6.5, 8.5].map((z) => k.segment([106, 70, z], [168, 70, z], s.P) + k.segment([168, 70, z], [168, 8, z], s.P)).join("");
    out.push(s.box(106, 8, 2.5, 62, 62, 8, { r: 0, inner: s.line(pages) }));
    out.push(s.box(104, 6, 10.5, 66, 66, 2.5, { r: 2, bevel: 0.6, tone: "hi" }));
    out.push(s.line(k.lineOnTop([112, 6], [112, 72], 13, s.P)), s.markOn(127, 20, 13, 0.046));
    out.push(s.box(150, 72, 9, 5, 9, 0.8, { r: 0, ink: true }));
  }
  if (plan >= 2) {
    // Letterhead, business cards, app icons
    out.push(s.box(-80, 90, 0, 96, 62, 3, { r: 2 }), s.box(-76, 94, 3, 88, 54, 3, { r: 0, tone: "hi", inner: s.line(k.segment([-76, 148, 4.5], [12, 148, 4.5], s.P) + k.segment([12, 148, 4.5], [12, 94, 4.5], s.P)) }));
    out.push(s.markOn(-70, 99, 6, 0.024));
    out.push(s.outline(-46, 102, 6, 46, 2.4, 1), s.outline(-46, 110, 6, 50, 2.4, 1), s.outline(-46, 118, 6, 50, 2.4, 1), s.outline(-46, 126, 6, 36, 2.4, 1), s.outline(-70, 138, 6, 22, 2.4, 1));
    [0, 4, 8].forEach((z, i) => out.push(s.box(34 + i * 1.5, 98 - i, z, 56, 36, 4, { r: 1, tone: "hi" })));
    out.push(s.markOn(43, 104, 12, 0.032), s.outline(68, 108, 12, 18, 2.4, 1), s.outline(68, 114, 12, 13, 2.4, 1), s.outline(68, 120, 12, 16, 2.4, 1));
    out.push(s.box(108, 92, 0, 40, 40, 11, { r: 9, bevel: 1, ink: true, tone: "hi" }));
    out.push(`<g class="plan-reverse">${s.markOn(117, 101, 11, 0.037)}</g>`);
    out.push(s.box(156, 92, 0, 24, 24, 8, { r: 6, bevel: 0.8, tone: "hi" }), s.markOn(162, 98, 8, 0.02));
    out.push(s.cyl(165, 133, 0, 9, 6, { tone: "hi" }), s.markOn(161, 128.5, 6, 0.0145));
  }
  return out.join("");
}

/** UI UX: a bench that sets a screen from raised components; the arm presses the last button into its
 *  wireframe slot. Pro: the flow continues on two phones. Enterprise: a case of spare components. */
function uiux(plan: number) {
  const [x, y, w, d] = [-102, -84, [212, 324, 324][plan], [166, 166, 246][plan]];
  const s = sceneOf([...benchPoints(x, y, w, d), [84, 14, 60]], 62, 46);
  const out = [s.bench(x, y, w, d)];
  const TOP = 8;
  const text = (tx: number, ty: number, tw: number, z = TOP) => s.box(tx, ty, z, tw, 4, 2, { r: 1.5, tone: "mid" });
  const crossed = (px: number, py: number, pw: number, pd: number, z: number) =>
    s.outline(px, py, z, pw, pd, 1, "mid") + s.line(k.lineOnTop([px, py], [px + pw, py + pd], z, s.P) + k.lineOnTop([px + pw, py], [px, py + pd], z, s.P));

  out.push(s.box(-82, -64, 0, 142, 128, TOP, { r: 7, bevel: 1.2, tone: "hi" }));
  out.push(s.line(k.lineOnTop([-82, -48], [60, -48], TOP, s.P), "mid"));
  out.push(s.line([-73, -66, -59].map((u) => k.ring(u, -56, 2.2, TOP, s.P, 16)).join(""), "mid"), s.outline(-46, -59.5, TOP, 74, 7, 3.4));
  // Hero picture: a frame, a sun and two hills
  out.push(s.box(-74, -40, TOP, 66, 50, 5, { r: 2, bevel: 0.8, tone: "hi" }));
  out.push(s.line(k.onTop([[-74, 2], [-54, -18], [-38, 0], [-26, -12], [-8, 4]], 13, s.P), "hi"), s.cyl(-22, -28, 13, 5, 2, { ink: true }));
  out.push(s.box(0, -40, TOP, 50, 8, 3.5, { r: 2, ink: true }), s.box(0, -27, TOP, 34, 8, 3.5, { r: 2, ink: true }), text(0, -12, 48), text(0, -4, 40));
  // The button's slot stays drawn on the screen under the button
  out.push(crossed(0, 6, 36, 14, TOP));
  for (const [cx, cw] of [[-74, 38], [-30, 38]]) {
    out.push(s.box(cx, 26, TOP, cw, 30, 4, { r: 2, bevel: 0.7, tone: "hi" }), s.cyl(cx + 9, 35, 12, 4.5, 2), text(cx + 6, 44, 26, 12), text(cx + 6, 50, 18, 12));
  }
  out.push(crossed(14, 26, 38, 30, TOP));

  if (plan >= 1) {
    // The flow line that leads from the screen to the phones, under the arm
    const flow = (from: number, to: number) =>
      s.line(k.lineOnTop([from, -20], [to - 1, -20], 0, s.P) + k.onTop([[to - 6, -24], [to - 1, -20], [to - 6, -16]], 0, s.P), "hi") + s.dots([[from + 1, -20, 0]], 1.6, "hi");
    out.push(flow(61, 112), s.line(k.lineOnTop([158, -20], [166, -20], 0, s.P), "hi"));
  }

  // The arm. The rod runs up behind the barrel, so lifting it needs no clipping
  out.push(s.move([0, 0, 11], s.box(0, 6, TOP, 36, 14, 6, { r: 6.5, bevel: 0.8, ink: true, tone: "hi" }) + s.cyl(18, 13, 14, 5, 2) + s.cyl(18, 13, 16, 2, 16, { tone: "hi", crease: "none" })));
  out.push(s.box(74, 2, 0, 24, 24, 5, { r: 3, bevel: 0.8 }), s.dots([[78, 6, 5], [94, 6, 5], [78, 22, 5], [94, 22, 5]], 0.7));
  out.push(s.cyl(86, 14, 5, 6.5, 4), s.cyl(86, 14, 9, 4.2, 19, { crease: "none", tone: "hi", inner: s.bands(86, 14, 4.2, 14, 22) }));
  out.push(s.box(8, 7, 28, 88, 13, 7, { r: 4, bevel: 0.8, tone: "hi" }), s.outline(32, 11, 35, 40, 5, 2.4), s.cyl(18, 13, 35, 5.5, 15, { tone: "hi", inner: s.bands(18, 13, 5.5, 39, 42, 45) }));
  out.push(s.cyl(18, 13, 50, 3, 3), s.knob(86, 14, 35, 5.5, 7));

  if (plan >= 1) {
    // Two phones
    [112, 166].forEach((px, i) => {
      out.push(s.box(px, -62, 0, 46, 92, 7, { r: 8, bevel: 1, tone: "hi" }), s.outline(px + 3, -59, 7, 40, 86, 6), s.outline(px + 16, -56, 7, 14, 3.4, 1.6, "mid"));
      if (i === 0) {
        out.push(s.cyl(px + 23, -38, 7, 8, 3, { tone: "hi" }), text(px + 10, -24, 26, 7), s.box(px + 8, -14, 7, 30, 9, 3, { r: 2, tone: "hi" }), s.box(px + 8, -1, 7, 30, 9, 3, { r: 2, tone: "hi" }));
      } else {
        out.push(s.box(px + 7, -47, 7, 32, 26, 4, { r: 2, tone: "hi" }), s.line(k.onTop([[px + 11, -26], [px + 19, -36], [px + 25, -30], [px + 35, -42]], 11, s.P), "hi"));
        [-15, -5, 5].forEach((ty) => out.push(s.box(px + 7, ty, 7, 6, 6, 2, { r: 2 }), text(px + 17, ty + 1, 21, 7)));
      }
      out.push(s.box(px + 8, 14, 7, 30, 10, 4, { r: 4.8, ink: true, tone: "hi" }));
    });
  }
  if (plan >= 2) {
    // The component case: a tray with six cells
    const [cy, cd, cw] = [80, 60, 48];
    out.push(s.box(-82, cy, 0, cw * 6 + 4, cd, 3, { r: 0, tone: "hi" }), s.box(-82, cy, 3, cw * 6 + 4, 4, 9, { r: 0 }));
    for (let cell = 0; cell < 6; cell++) {
      const cx = -78 + cell * cw;
      const [a, b, c] = [cy + 9, cy + 23, cy + 37];
      out.push(s.box(cx - 4, cy + 4, 3, 4, cd - 4, 9, { r: 0 }));
      if (cell === 0) out.push(...[a, b, c].map((v, i) => s.box(cx + 5, v, 3, 32, 10, 5, { r: 4.8, ink: i === 1, tone: "hi" })));
      if (cell === 1) out.push(...[a, b, c].map((v, i) => s.box(cx + 9, v, 3, 24, 10, 4, { r: 4.8, tone: "hi" }) + s.cyl(cx + (i === 1 ? 14 : 28), v + 5, 7, 3.6, 2, { ink: i !== 1 })));
      if (cell === 2) out.push(...[a, b, c].map((v) => s.box(cx + 4, v, 3, 34, 10, 3, { r: 1.5, tone: "hi" }) + s.line(k.lineOnTop([cx + 9, v + 2], [cx + 9, v + 8], 6, s.P), "hi")));
      if (cell === 3) out.push(...[a, b + 7].flatMap((v, i) => [4, 24].map((u, j) => s.box(cx + u, v, 3, 14, 14, 5, { r: 3, ink: i === j, tone: "hi" }))));
      if (cell === 4) out.push(...[a, b, c].map((v, i) => s.box(cx + 4, v + 3, 3, 34, 4, 2, { r: 2 }) + s.cyl(cx + 12 + i * 9, v + 5, 5, 4.5, 3, { tone: "hi" })));
      if (cell === 5) out.push(s.cyl(cx + 12, a + 5, 3, 7, 4, { tone: "hi" }), s.cyl(cx + 30, a + 5, 3, 7, 4, { ink: true }), s.box(cx + 4, b + 3, 3, 34, 20, 4, { r: 2, tone: "hi" }), s.line(k.lineOnTop([cx + 9, b + 9], [cx + 30, b + 9], 7, s.P) + k.lineOnTop([cx + 9, b + 14], [cx + 24, b + 14], 7, s.P)));
    }
    out.push(s.box(-82 + cw * 6, cy + 4, 3, 4, cd - 4, 9, { r: 0 }), s.box(-82, cy + cd, 0, cw * 6 + 4, 4, 12, { r: 0, tone: "hi" }));
    for (let cell = 0; cell < 6; cell++) out.push(s.face(cy + cd + 4, s.line(pane(-68 + cell * cw, 3, 24, 6, 1))));
  }
  return out.join("");
}

/** Website: a computer showing the page. Pro: a rack with the site's other pages. Enterprise: the
 *  server and its disks. */
function website(plan: number) {
  const [x, y, w, d] = [-96, -62, [192, 298, 412][plan], 152];
  const tall = plan === 2 ? k.boxCorners({ x: 222, y: -50, w: 78, d: 60, r: 0 }, 0, 122) : [];
  const s = sceneOf([...benchPoints(x, y, w, d), [-80, -20, 136], [80, -20, 136], ...tall], 54);
  const out = [s.bench(x, y, w, d)];

  out.push(s.box(-34, -46, 0, 68, 44, 3, { r: 6, bevel: 0.8, tone: "hi" }), s.box(-12, -36, 3, 24, 10, 50, { r: 2 }));
  out.push(s.board(-80, 24, 160, 112, -26, 9, 6));
  const page = [
    `<path class="plan-paper" d="${pane(-74, 32, 148, 98, 2)}"/>`,
    s.line(pane(-74, 32, 148, 98, 2) + rule(-74, 120, 148) + disc(-68, 125, 1.8) + disc(-62, 125, 1.8) + disc(-56, 125, 1.8) + pane(-44, 122, 88, 6, 3), "mid"),
    s.line(rule(-64, 110, 16) + rule(18, 110, 10) + rule(34, 110, 10) + rule(50, 110, 14), "mid"),
    inkShape(pane(-64, 94, 58, 7, 1) + pane(-64, 84, 44, 7, 1) + pane(-64, 63, 28, 9, 4.5)),
    s.line(rule(-64, 79, 50) + rule(-64, 75.5, 40), "mid"),
    s.line(pane(8, 62, 56, 40, 2) + "M8 -72L26 -88L38 -76L48 -84L64 -70" + disc(52, 94, 4), "hi"),
    s.line(pane(-64, 37, 38, 18, 2) + pane(-19, 37, 38, 18, 2) + pane(26, 37, 38, 18, 2), "hi"),
    s.line([-59, -14, 31].map((u) => rule(u, 48, 20) + rule(u, 43, 27)).join(""), "mid"),
    `<circle cx="0" cy="-28" r="1.1" class="plan-solid"/>`,
  ];
  out.push(s.face(-17, page.join("")));
  // The pointer on the screen and the mouse on the desk move together
  out.push(s.move([-22, 0, 22], s.face(-17, `<path class="plan-solid plan-cursor" d="M-44 -66v15l3.6 -3.2l2.4 5.4l3 -1.3l-2.4 -5.3l4.8 -.5Z"/>`)));

  // Keyboard and mouse
  out.push(s.box(-72, 22, 0, 108, 48, 4, { r: 4, bevel: 0.8, tone: "hi" }));
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 10; col++) {
      if (row === 3 && col > 2 && col < 7) continue;
      out.push(s.box(-67.5 + col * 10, 26 + row * 10.2, 4, 8.6, 8.6, 3, { r: 0, ink: row === 1 && col === 9 }));
    }
    if (row === 3) out.push(s.box(-37.5, 26 + row * 10.2, 4, 38.6, 8.6, 3, { r: 0 }));
  }
  out.push(s.box(46, 14, 0, 42, 60, 1, { r: 3, tone: "lo" }));
  out.push(s.move([-14, -8, 0], s.box(62, 32, 1, 18, 30, 7, { r: 8.5, bevel: 1, tone: "hi" }) + s.line(k.lineOnTop([71, 32], [71, 46], 8, s.P), "mid") + s.box(69.4, 37, 8, 3.2, 6, 1.6, { r: 1.5, ink: true })));

  if (plan >= 1) {
    // Four pages standing in a slotted block; the third lifts out
    out.push(s.box(106, -52, 0, 86, 112, 10, { r: 4, bevel: 1, tone: "hi" }));
    [-42, -16, 10, 36].forEach((py, i) => {
      const sheet = [
        `<path class="plan-paper" d="${pane(118, 14, 62, 68, 1)}"/>`,
        s.line(rule(114, 80, 70) + disc(119, 84, 1.4) + disc(124, 84, 1.4) + disc(129, 84, 1.4), "mid"),
        i === 3
          ? inkShape(pane(120, 66, 40, 7, 1) + pane(120, 18, 22, 7, 3.4)) +
            s.line(pane(120, 32, 26, 28, 1) + "M120 -40L130 -50L138 -42L146 -48", "hi") +
            s.line([58, 52, 46, 40, 34].map((z) => rule(152, z, z % 3 ? 26 : 20)).join(""), "mid")
          : s.line(pane(120, 66, 34, 7, 1) + rule(160, 70, 18), "mid"),
      ].join("");
      const body = s.board(114, 10, 70, 80, py, 5, 3) + s.face(py + 5, sheet);
      out.push(s.outline(112, py - 1, 10, 74, 8, 1, "mid"), i === 2 ? s.move([0, 0, 18], body) : body);
    });
    out.push(s.face(60, s.line(pane(136, 2.5, 26, 5, 1))));
  }
  if (plan >= 2) {
    // The server: six units, then a stack of disks beside it, and the cable to the rack
    out.push(s.box(222, -50, 0, 78, 60, 4, { r: 2 }), s.box(224, -48, 4, 74, 56, 118, { r: 3, bevel: 1, tone: "hi" }));
    const units = Array.from({ length: 6 }, (_, i) => {
      const z = 10 + i * 18;
      const vents = Array.from({ length: 7 }, (_, j) => pane(233 + j * 4.4, z + 4, 2, 7, 1)).join("");
      return s.line(pane(228, z, 66, 15, 1.5), "hi") + s.line(vents, "mid") + (i === 4 ? inkShape(pane(268, z + 4, 20, 7, 1)) : s.line(pane(268, z + 4, 12, 7, 1), "mid") + `<circle class="plan-solid" cx="287" cy="${-(z + 7.5)}" r="1.7"/>`);
    });
    out.push(s.face(8, units.join("")));
    const slot = (sy: number, z: number) => k.pathOf(k.roundedPlan({ x: sy, y: z, w: 2, d: 26, r: 1 }, 3).map(([u, v]) => s.at([298, u, v])), true);
    out.push(s.line([20, 76].flatMap((z) => [-38, -31, -24, -17, -10, -3].map((sy) => slot(sy, z))).join("")));
    [0, 14, 28].forEach((z, i) => {
      out.push(s.cyl(258, 48, z, 25, 11, { tone: "hi", bevel: 1, inner: s.bands(258, 48, 25, z + 3.5) }));
      if (i < 2) out.push(s.cyl(258, 48, z + 11, 20, 3, { tone: "lo" }));
      out.push(`<circle class="plan-solid" cx="${s.at([258 - 4, 73, z + 7])[0].toFixed(1)}" cy="${s.at([258 - 4, 72.7, z + 7])[1].toFixed(1)}" r="1.6"/>`);
    });
    out.push(s.line(k.ring(258, 48, 17, 39, s.P) + k.ring(258, 48, 5, 39, s.P, 20), "mid"));
  }
  return out.join("");
}

/** Mobile app: a phone in a dock and a probe that taps its button. Pro: the second platform and a
 *  bell for notifications. Enterprise: a payment terminal and the dashboard cabinet. */
function mobile(plan: number) {
  const [x, y, w, d] = [-70, -58, [140, 240, 356][plan], 152];
  const tall = plan === 2 ? k.boxCorners({ x: 196, y: -46, w: 78, d: 50, r: 0 }, 0, 128) : [];
  const s = sceneOf([...benchPoints(x, y, w, d), ...k.boxCorners({ x: -36, y: -28, w: plan ? 172 : 72, d: 9, r: 0 }, 0, 146), ...tall], 54);
  const out = [s.bench(x, y, w, d)];

  const dock = (dx: number, dw: number) => s.box(dx, -44, 0, dw, 44, 9, { r: 5, bevel: 1, tone: "hi" });
  const clip = (cx: number) => s.box(cx, -19, 9, 9, 7, 7, { r: 1.5, bevel: 0.5 });
  out.push(dock(-48, 96), s.board(-36, 9, 72, 137, -28, 9, 11));
  out.push(
    s.face(
      -19,
      [
        `<path class="plan-paper" d="${pane(-32, 13, 64, 129, 8)}"/>`,
        s.line(pane(-32, 13, 64, 129, 8), "mid"),
        inkShape(pane(-10, 133, 20, 5, 2.5)),
        s.line(disc(-20, 122, 5) + rule(-10, 124, 26) + rule(-10, 120, 18), "mid"),
        s.line(pane(-26, 80, 52, 34, 4) + "M-26 -88L-12 -102L-2 -92L8 -100L26 -84" + disc(14, 107, 3), "hi"),
        s.line(pane(-26, 58, 24, 17, 3) + pane(2, 58, 24, 17, 3), "hi"),
        s.line(rule(-21, 68, 12) + rule(-21, 64, 8) + rule(7, 68, 12) + rule(7, 64, 8), "mid"),
        s.line(rule(-26, 51, 40) + rule(-26, 47, 30), "mid"),
        inkShape(pane(-26, 28, 52, 13, 6.5)),
        s.line(rule(-9, 18, 18), "hi"),
      ].join(""),
    ),
  );
  out.push(clip(-34), clip(25));

  if (plan >= 1) {
    out.push(dock(56, 92), s.board(68, 9, 68, 133, -28, 9, 6));
    out.push(
      s.face(
        -19,
        [
          `<path class="plan-paper" d="${pane(71, 13, 62, 126, 4)}"/>`,
          s.line(pane(71, 13, 62, 126, 4), "mid"),
          `<circle class="plan-solid" cx="102" cy="-133" r="2.2"/>`,
          // The push notification
          inkShape(pane(75, 110, 54, 16, 4)),
          `<g class="plan-reverse">${inkShape(disc(83, 118, 3.4) + pane(90, 119, 28, 2.2, 1) + pane(90, 114.5, 20, 2.2, 1))}</g>`,
          s.line([88, 68, 48].map((z) => pane(75, z, 54, 16, 3)).join(""), "hi"),
          s.line([88, 68, 48].map((z) => disc(83, z + 8, 4) + rule(92, z + 10, 28) + rule(92, z + 5.5, 19)).join(""), "mid"),
          s.line(rule(71, 34, 62), "mid"),
          s.line(pane(79, 21, 8, 8, 1.5) + disc(102, 25, 4.4) + pane(117, 21, 8, 8, 1.5), "hi"),
        ].join(""),
      ),
    );
    out.push(clip(70), clip(125));
  }

  // The tapper: a rail with a ruler, a bushing, and the carriage the rod slides into
  out.push(s.box(-13, 6, 0, 26, 80, 4, { r: 1.5, bevel: 0.6 }), s.ruler(15, 6, 80, "y"));
  const spring = k.coil(17, 40, [0, 34], 5, 6, "y", s.P);
  out.push(s.line(spring.back, "mid"));
  out.push(s.move([0, 11, 0], s.box(-4.5, -19, 29.5, 9, 6, 9, { r: 3, tone: "hi" }) + s.box(-2, -13, 32, 4, 56, 4, { r: 1, tone: "hi", crease: "none" })));
  out.push(s.box(-8, 10, 4, 16, 7, 38, { r: 1.5, bevel: 0.5 }), s.box(-2, 17, 32, 4, 24, 4, { r: 0, tone: "hi", crease: "none" }), s.line(spring.front, "hi"));
  out.push(s.box(-14, 40, 4, 28, 30, 38, { r: 3, bevel: 1, tone: "hi" }), s.knob(0, 55, 42, 7, 6));
  out.push(s.dots([[-9, 45, 42], [9, 45, 42], [-9, 65, 42], [9, 65, 42]], 0.8), s.face(70, s.line(pane(-8, 14, 16, 12, 1.5), "mid") + inkShape(disc(0, 34, 2))));

  if (plan >= 1) {
    // The bell
    out.push(s.cyl(102, 44, 0, 27, 4, { tone: "hi", bevel: 1 }), s.cyl(102, 44, 4, 22, 2), s.dome(102, 44, 6, 21));
    out.push(s.cyl(102, 44, 26, 3, 4), s.cyl(102, 44, 30, 5, 3, { ink: true, tone: "hi" }));
  }
  if (plan >= 2) {
    // The dashboard cabinet, then the card terminal
    out.push(s.box(194, -48, 0, 82, 54, 5, { r: 2 }), s.box(196, -46, 5, 78, 50, 123, { r: 3, bevel: 1, tone: "hi" }));
    const bars = [9, 15, 12, 21, 26].map((h, i) => pane(206 + i * 7, 74, 4.4, h, 0.6)).join("");
    out.push(
      s.face(
        4,
        [
          `<path class="plan-paper" d="${pane(201, 66, 68, 55, 3)}"/>`,
          s.line(pane(201, 66, 68, 55, 3), "hi"),
          s.line(rule(201, 111, 68) + disc(206, 116, 1.5) + disc(211, 116, 1.5) + rule(204, 73, 40), "mid"),
          inkShape(bars),
          s.line(disc(255, 97, 8.5) + "M255 -97V-105.5M255 -97L262 -92.2", "hi"),
          s.line(rule(247, 82, 16) + rule(247, 77, 11), "mid"),
          s.line([10, 28, 46].map((z) => pane(201, z, 68, 15, 1.5)).join(""), "hi"),
          s.line([10, 28, 46].flatMap((z) => Array.from({ length: 7 }, (_, j) => pane(206 + j * 4.6, z + 4, 2, 7, 1))).join(""), "mid"),
          inkShape([10, 28, 46].map((z) => disc(262, z + 7.5, 1.8)).join("")),
        ].join(""),
      ),
    );
    const slot = (sy: number, z: number) => k.pathOf(k.roundedPlan({ x: sy, y: z, w: 2, d: 28, r: 1 }, 3).map(([u, v]) => s.at([274, u, v])), true);
    out.push(s.line([16, 82].flatMap((z) => [-37, -30, -23, -16, -9].map((sy) => slot(sy, z))).join("")));
    out.push(s.box(162, 16, 0, 46, 64, 13, { r: 6, bevel: 1, tone: "hi" }));
    out.push(s.outline(167, 21, 13, 36, 16, 2, "hi"), s.outline(171, 25, 13, 20, 2.4, 1), s.outline(171, 30, 13, 13, 2.4, 1));
    for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) out.push(s.box(168 + col * 12, 42 + row * 10, 13, 9.6, 7.4, 2.4, { r: 1, ink: row === 2 && col === 2 }));
    out.push(s.box(166, 80, 4, 38, 9, 1.6, { r: 0, ink: true, tone: "hi" }));
    out.push(s.box(228, 24, 0, 40, 26, 1.8, { r: 3, tone: "hi" }), s.outline(233, 29, 1.8, 7, 6, 1, "mid"), s.line(k.lineOnTop([228, 42], [268, 42], 1.8, s.P), "mid"));
  }
  return out.join("");
}

/** The inside of the SVG for one plan. Same order as pricing.services in the dictionary. */
export const planFigure = (service: number, plan: number) => [logo, uiux, website, mobile][service](plan);
