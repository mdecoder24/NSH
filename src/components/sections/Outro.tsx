import { lineTint } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type OutroProps = { lines: string[]; line: RouteLine };

/** Closing thought of a section, in a tinted callout. */
export function Outro({ lines, line }: OutroProps) {
  if (!lines.length) return null;
  return (
    <div className={cn("space-y-2 rounded-card p-5 md:p-6", lineTint[line])}>
      {lines.map((p) => (
        <p key={p} className="font-display text-h4 font-semibold text-ink">
          {p}
        </p>
      ))}
    </div>
  );
}
