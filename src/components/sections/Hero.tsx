import type { SectionContent } from "@/content/types";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { linePanel } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";
import { sentences } from "@/lib/sentences";

export type HeroProps = {
  content: SectionContent;
  line: RouteLine;
  media: ReactNode;
  /** Paragraphs kept in the panel; the rest follow below it. */
  lead?: number;
  children?: ReactNode;
};

/** The page's opening panel in its pillar colour, then its introduction. */
export function Hero({ content, line, media, lead = 1, children }: HeroProps) {
  const [first, ...others] = content.intro.slice(lead);
  return (
    <>
      <Container className="pt-4 md:pt-6">
        <div
          className={cn(
            "grid gap-8 rounded-panel p-5 pt-9 sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12 lg:p-6 lg:pl-14",
            linePanel[line],
          )}
        >
          <div className="lg:py-10">
            {content.label !== content.title ? (
              <p className="mb-3 text-lead font-semibold">{content.label}</p>
            ) : null}
            <h1 className="text-h1">
              {sentences(content.title).map((s) => (
                <span key={s} className="inline-block md:block">
                  {s}{" "}
                </span>
              ))}
            </h1>
            <div className="mt-5 max-w-xl space-y-3">
              {content.intro.slice(0, lead).map((p) => (
                <p key={p} className="text-lead">
                  {p}
                </p>
              ))}
            </div>
            {content.buttons.length ? (
              <CtaButtons labels={content.buttons} panel className="mt-8" />
            ) : null}
          </div>
          <div className="lg:h-full lg:min-h-[28rem] lg:[&>.photo]:aspect-auto lg:[&>.photo]:h-full">
            {media}
          </div>
        </div>
      </Container>
      <Container className="py-12 md:py-16">
        {first ? (
          <div
            className={cn(
              "grid gap-x-14 gap-y-6",
              others.length > 0 && "lg:grid-cols-2",
            )}
          >
            <p className="font-display text-h2 font-bold text-ink">{first}</p>
            {others.length ? (
              <div
                className={cn(
                  "grid content-start gap-x-10 gap-y-5",
                  others.length > 1 && "md:grid-cols-2",
                  others.length === 3 && "md:[&>p:last-child]:col-span-2",
                )}
              >
                {others.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
        {children ? <div className="mt-10">{children}</div> : null}
      </Container>
    </>
  );
}
