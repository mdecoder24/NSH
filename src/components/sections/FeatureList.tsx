import type { RouteLine } from "@/config/site";
import { lineBg } from "@/config/lines";
import { cn } from "@/lib/cn";

export type FeatureListProps = {
  items: string[];
  line: RouteLine;
  columns?: 1 | 2;
};

export function FeatureList({ items, line, columns = 1 }: FeatureListProps) {
  return (
    <ul
      className={cn(
        "border-t border-line",
        columns === 2 && "gap-x-10 md:grid md:grid-cols-2",
      )}
    >
      {items.map((item) => (
        <li
          key={item}
          className="rise group flex gap-4 border-b border-line py-4 text-ink"
        >
          <span
            aria-hidden
            className={cn(
              "mt-2.5 h-1 w-4 shrink-0 origin-left rounded-full transition group-hover:scale-x-150",
              lineBg[line],
            )}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
