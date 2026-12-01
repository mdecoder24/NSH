import type { CSSProperties } from "react";
import { Scrub } from "@/components/hand/Scrub";
import { lineText } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

const marks = {
  tick: "M3 14 C6 17 8 20 10 23 C14 14 20 7 28 2",
  arrow: "M2 14 C9 12 17 12 27 13 M19 5 C22 8 25 11 28 13 C25 15 22 18 19 22",
};

export type FeatureListProps = {
  items: string[];
  line: RouteLine;
  columns?: 1 | 2;
  mark?: keyof typeof marks;
  className?: string;
};

/** A list written on ruled paper; the pen marks each line as you read down. */
export function FeatureList({
  items,
  line,
  columns = 1,
  mark = "tick",
  className,
}: FeatureListProps) {
  return (
    <Scrub className={className}>
      <ul
        style={{ "--n": items.length } as CSSProperties}
        className={cn("grid gap-x-16", columns === 2 && "md:grid-cols-2")}
      >
        {items.map((item, i) => (
          <li
            key={item}
            className="flex gap-4 border-b-2 border-rule py-3.5 text-ink"
          >
            <svg
              viewBox="0 0 30 26"
              aria-hidden
              fill="none"
              stroke="currentColor"
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn("mt-0.5 h-5.5 w-6.5 shrink-0", lineText[line])}
            >
              <path
                d={marks[mark]}
                pathLength={1}
                className="stroke-in"
                style={{ "--i": i } as CSSProperties}
              />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </Scrub>
  );
}
