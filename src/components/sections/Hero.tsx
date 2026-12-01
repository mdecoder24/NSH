import type { SectionContent } from "@/content/types";
import type { CSSProperties, ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { Station } from "@/components/ui/Station";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";
import { sentences } from "@/lib/sentences";

export type HeroProps = {
  content: SectionContent;
  line: RouteLine;
  media?: ReactNode;
  /** "beside" places media in the right column, "below" runs it full width. */
  layout?: "beside" | "below";
  size?: "display" | "h1";
  lead?: number;
};

export function Hero({
  content,
  line,
  media,
  layout = "beside",
  size = "h1",
  lead = 1,
}: HeroProps) {
  const beside = layout === "beside";
  return (
    <Container className="pt-12 pb-16 md:pt-20 md:pb-24">
      <div
        className={cn(
          beside &&
            "grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16",
        )}
      >
        <div>
          {content.label !== content.title ? (
            <p className="mb-5 flex items-center gap-2.5 font-medium text-muted">
              <Station line={line} filled />
              {content.label}
            </p>
          ) : null}
          <h1
            className={cn(
              "max-w-5xl",
              size === "display" ? "text-display" : "text-h1",
            )}
          >
            {sentences(content.title).map((s, i) => (
              <span
                key={s}
                className="enter-line inline-block md:block"
                style={{ "--i": i } as CSSProperties}
              >
                {s}{" "}
              </span>
            ))}
          </h1>
          <div
            className={cn(
              "enter-up mt-8 max-w-2xl space-y-4",
              !beside && "md:max-w-5xl md:columns-2 md:gap-12 md:space-y-0",
            )}
          >
            {content.intro.map((p, i) => (
              <p
                key={p}
                className={cn(
                  i < lead && "text-lead text-ink",
                  !beside && "break-inside-avoid md:pb-4",
                )}
              >
                {p}
              </p>
            ))}
          </div>
          {content.buttons.length ? (
            <CtaButtons labels={content.buttons} className="enter-up mt-9" />
          ) : null}
        </div>
        {media ? (
          <div className={cn("enter-scale", !beside && "mt-14")}>{media}</div>
        ) : null}
      </div>
    </Container>
  );
}
