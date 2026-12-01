import { lineBg } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type SectionHeadingProps = {
  label?: string;
  title: string;
  intro?: string[];
  line: RouteLine;
  /** Title on the left, introduction on the right. */
  wide?: boolean;
  className?: string;
};

export function SectionHeading({
  label,
  title,
  intro = [],
  line,
  wide,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "rise",
        wide &&
          intro.length > 0 &&
          "grid gap-x-16 gap-y-5 lg:grid-cols-[1.35fr_1fr] lg:items-end",
        className,
      )}
    >
      <div className={wide ? "max-w-4xl" : undefined}>
        {label && label !== title ? (
          <p className="mb-4 flex items-center gap-3 font-semibold text-muted">
            <span aria-hidden className={cn("tick", lineBg[line])} />
            {label}
          </p>
        ) : null}
        <h2 className="text-h2">{title}</h2>
      </div>
      {intro.length ? (
        <div className={cn("space-y-3", !wide && "mt-5")}>
          {intro.map((p) => (
            <p key={p} className="text-lead">
              {p}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
