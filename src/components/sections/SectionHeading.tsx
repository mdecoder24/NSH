import { lineBg } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type SectionHeadingProps = {
  label?: string;
  title: string;
  intro?: string[];
  line: RouteLine;
  className?: string;
};

export function SectionHeading({
  label,
  title,
  intro = [],
  line,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <span
        aria-hidden
        className={cn("mb-5 block h-1.5 w-10 rounded-full", lineBg[line])}
      />
      {label && label !== title ? (
        <p className="mb-2 font-semibold text-muted">{label}</p>
      ) : null}
      <h2 className="text-h2">{title}</h2>
      {intro.map((p) => (
        <p key={p} className="mt-3 text-lead">
          {p}
        </p>
      ))}
    </div>
  );
}
