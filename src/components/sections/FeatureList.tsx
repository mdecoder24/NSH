import type { RouteLine } from "@/config/site";
import { Station } from "@/components/ui/Station";
import { cn } from "@/lib/cn";

export type FeatureListProps = {
  items: string[];
  line: RouteLine;
  columns?: 1 | 2;
  /** Without the raised panel, for use inside another panel. */
  bare?: boolean;
  className?: string;
};

export function FeatureList({
  items,
  line,
  columns = 1,
  bare,
  className,
}: FeatureListProps) {
  return (
    <ul
      className={cn(
        "grid content-center gap-x-10 gap-y-4",
        columns === 2 && "md:grid-cols-2",
        !bare && "rounded-card bg-surface p-6 shadow-card md:p-8",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex gap-3.5 text-ink">
          <Station line={line} className="mt-1" />
          {item}
        </li>
      ))}
    </ul>
  );
}
