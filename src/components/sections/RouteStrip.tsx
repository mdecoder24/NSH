import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { PencilRoute } from "@/components/hand/PencilRoute";
import type { RouteLine } from "@/config/site";
import { lineVars } from "@/lib/lineVars";

export type RouteStripProps = {
  stops: { name: string; icon: LucideIcon }[];
  line: RouteLine;
  /** Each stop stands higher than the last. */
  rising?: boolean;
};

/** A few stops joined by one pencil line: across on desktop, down on a phone. */
export function RouteStrip({ stops, line, rising }: RouteStripProps) {
  return (
    <PencilRoute line={line}>
      <ol
        style={lineVars(line)}
        className="grid gap-10 sm:auto-cols-fr sm:grid-flow-col sm:gap-4"
      >
        {stops.map(({ name, icon: Icon }, i) => (
          <li
            key={name}
            style={
              {
                "--lift": rising
                  ? `${(stops.length - 1 - i) * 3.25}rem`
                  : "0rem",
              } as CSSProperties
            }
            className="flex items-center gap-5 sm:mt-(--lift) sm:flex-col sm:text-center"
          >
            <span
              aria-hidden
              data-anchor
              className="step-number relative flex size-18 shrink-0 items-center justify-center lg:size-22"
            >
              <Icon size={34} strokeWidth={1.75} />
            </span>
            <span className="font-hand text-h3 text-ink">{name}</span>
          </li>
        ))}
      </ol>
    </PencilRoute>
  );
}
