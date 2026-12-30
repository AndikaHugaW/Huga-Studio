export type LogoPiece = {
  points: [number, number][];
  /** Where the fill starts: the middle of the piece, or its left or right edge. */
  fillFrom: "center" | "left" | "right";
};

/** The Huga mark on a 640 x 640 sheet, in the order GridLogoReveal draws it. */
export const HUGA_LOGO: LogoPiece[] = [
  { points: [[225, 320], [320, 272], [415, 320], [320, 368]], fillFrom: "center" },
  { points: [[104, 142.5], [222.5, 86], [222.5, 320], [104, 263.5]], fillFrom: "right" },
  { points: [[536, 142.5], [417.5, 86], [417.5, 320], [536, 263.5]], fillFrom: "left" },
  { points: [[104, 497.5], [222.5, 554], [222.5, 320], [104, 376.5]], fillFrom: "right" },
  { points: [[536, 497.5], [417.5, 554], [417.5, 320], [536, 376.5]], fillFrom: "left" },
];
