import { lineBg } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type FeatureListProps = {
  items: string[];
  line: RouteLine;
  columns?: 1 | 2;
  className?: string;
};

/** One tile per item. */
export function FeatureList({
  items,
  line,
  columns = 2,
  className,
}: FeatureListProps) {
  return (
    <ul
      className={cn(
        "grid gap-2.5",
        columns === 2 &&
          "md:grid-cols-2 md:[&>li:last-child:nth-child(odd)]:col-span-2",
        className,
      )}
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 rounded-card bg-mist px-4 py-3.5 text-ink"
        >
          <span
            aria-hidden
            className={cn(
              "mt-[0.45rem] size-2.5 shrink-0 rounded-full",
              lineBg[line],
            )}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
