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
};

/** The page's colour, edge to edge, with a slanted photograph bleeding off the right. */
export function Hero({ content, line, media, lead = 1 }: HeroProps) {
  const [first, ...others] = content.intro.slice(lead);
  return (
    <>
      <div className={cn("relative overflow-hidden", linePanel[line])}>
        <Container className="py-14 md:py-20 lg:flex lg:min-h-[38rem] lg:items-center">
          <div className="lg:w-[56%] lg:pr-10">
            {content.label !== content.title ? (
              <p className="enter-up mb-5 text-lead font-semibold">
                {content.label}
              </p>
            ) : null}
            <h1 className="text-hero">
              {sentences(content.title).map((s) => (
                <span key={s} className="inline-block md:block">
                  {s}{" "}
                </span>
              ))}
            </h1>
            <div className="enter-up mt-7 max-w-xl space-y-3">
              {content.intro.slice(0, lead).map((p) => (
                <p key={p} className="text-lead">
                  {p}
                </p>
              ))}
            </div>
            {content.buttons.length ? (
              <CtaButtons
                labels={content.buttons}
                panel
                className="enter-up mt-9"
              />
            ) : null}
          </div>
        </Container>
        <div className="slant-side lg:absolute lg:inset-y-0 lg:right-0 lg:w-[43%] [&>div]:rounded-none lg:[&>div]:size-full">
          {media}
        </div>
      </div>
      {first ? (
        <Container className="py-14 md:py-20">
          <p className="max-w-5xl font-display text-h2 font-bold text-ink">
            {first}
          </p>
          {others.length ? (
            <div
              className={cn(
                "mt-8 grid gap-x-16 gap-y-5",
                others.length > 1 && "md:grid-cols-2",
                others.length === 3 && "lg:grid-cols-3",
              )}
            >
              {others.map((p) => (
                <p key={p} className="max-w-3xl text-lead">
                  {p}
                </p>
              ))}
            </div>
          ) : null}
        </Container>
      ) : null}
    </>
  );
}
