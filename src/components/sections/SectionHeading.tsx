import { Mark } from "@/components/hand/Mark";
import { Scrub } from "@/components/hand/Scrub";
import { lineText } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";
import { lastWords } from "@/lib/lastWords";

export type SectionHeadingProps = {
  label?: string;
  title: string;
  intro?: string[];
  line: RouteLine;
  /** Title on the left, introduction on the right. */
  wide?: boolean;
  className?: string;
};

/** Handwritten label, title, and a pen stroke under its last words. */
export function SectionHeading({
  label,
  title,
  intro = [],
  line,
  wide,
  className,
}: SectionHeadingProps) {
  const [head, tail] = lastWords(title, 2);
  return (
    <Scrub
      className={cn(
        wide &&
          intro.length > 0 &&
          "grid gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr] lg:items-end",
        className,
      )}
    >
      <div className={wide ? "max-w-4xl" : undefined}>
        {label && label !== title ? (
          <p
            className={cn(
              "mb-3 font-hand text-h3",
              line === "mentorship" ? "text-ink" : lineText[line],
            )}
          >
            {label}
          </p>
        ) : null}
        <h2 className="text-h2">
          {head}
          <Mark kind={title.length % 2 ? "underline" : "wave"}>{tail}</Mark>
        </h2>
      </div>
      {intro.length ? (
        <div className={cn("space-y-3", !wide && "mt-7")}>
          {intro.map((p) => (
            <p key={p} className="text-lead">
              {p}
            </p>
          ))}
        </div>
      ) : null}
    </Scrub>
  );
}
