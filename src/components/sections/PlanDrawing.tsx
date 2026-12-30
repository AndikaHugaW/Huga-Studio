import { useMemo } from "react";
import { HEIGHT, MARK, WIDTH, planFigure } from "./plan-figures";

export const mark = (x: number, y: number, scale: number) =>
  MARK.map((shape) => `M${shape.map(([px, py]) => `${(x + px * scale).toFixed(2)} ${(y + py * scale).toFixed(2)}`).join("L")}Z`).join("");

type Props = { service: number; plan: number; drawn: boolean; highlighted: boolean };

/** The machine at the top of a plan. `drawn` lets its moving part slide into place (globals.css, .plan-drawing). */
export default function PlanDrawing({ service, plan, drawn, highlighted }: Props) {
  const figure = useMemo(() => ({ __html: planFigure(service, plan) }), [service, plan]);
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      fill="none"
      data-drawn={drawn}
      data-highlighted={highlighted}
      className="plan-drawing block h-auto w-full overflow-visible"
      dangerouslySetInnerHTML={figure}
    />
  );
}
