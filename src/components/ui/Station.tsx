import type { RouteLine } from "@/config/site";
import { lineBg, lineBorder } from "@/config/lines";
import { cn } from "@/lib/cn";

export type StationProps = {
  line: RouteLine;
  filled?: boolean;
  className?: string;
};

/** Route-map stop marker, the recurring mark of the visual identity (D-017). */
export function Station({ line, filled, className }: StationProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-4 shrink-0 rounded-full border-4 bg-canvas",
        lineBorder[line],
        filled && lineBg[line],
        className,
      )}
    />
  );
}
