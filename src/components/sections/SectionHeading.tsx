import type { RouteLine } from "@/config/site";
import { Station } from "@/components/ui/Station";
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
    <div className={cn("rise max-w-3xl", className)}>
      {label && label !== title ? (
        <p className="mb-4 flex items-center gap-2.5 font-medium text-muted">
          <Station line={line} />
          {label}
        </p>
      ) : null}
      <h2 className="text-h2">{title}</h2>
      {intro.map((p) => (
        <p key={p} className="mt-5">
          {p}
        </p>
      ))}
    </div>
  );
}
