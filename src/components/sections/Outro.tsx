import type { RouteLine } from "@/config/site";
import { lineBorder } from "@/config/lines";
import { cn } from "@/lib/cn";

export type OutroProps = { lines: string[]; line: RouteLine };

/** Closing thought of a section. */
export function Outro({ lines, line }: OutroProps) {
  if (!lines.length) return null;
  return (
    <div
      className={cn(
        "rise mt-8 max-w-3xl space-y-2 border-l-4 pl-5",
        lineBorder[line],
      )}
    >
      {lines.map((p) => (
        <p key={p} className="text-lead font-medium text-ink">
          {p}
        </p>
      ))}
    </div>
  );
}
