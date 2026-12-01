import { lineBg } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type FeatureListProps = {
  items: string[];
  line: RouteLine;
  columns?: 1 | 2;
  /** Inside a colour panel: inherits its text colour. */
  onPanel?: boolean;
  className?: string;
};

export function FeatureList({
  items,
  line,
  columns = 1,
  onPanel,
  className,
}: FeatureListProps) {
  return (
    <ul
      className={cn(
        "grid gap-x-16",
        columns === 2 && "md:grid-cols-2",
        className,
      )}
    >
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "flex gap-4 border-t py-4",
            onPanel
              ? "border-current/25 first:border-t-0"
              : "border-line text-ink",
          )}
        >
          <span
            aria-hidden
            className={cn("tick mt-1", onPanel ? "bg-current" : lineBg[line])}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
