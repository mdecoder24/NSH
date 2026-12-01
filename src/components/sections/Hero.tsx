import type { SectionContent } from "@/content/types";
import type { CSSProperties, ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { Station } from "@/components/ui/Station";
import { lineBorder } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";
import { sentences } from "@/lib/sentences";

export type HeroProps = {
  content: SectionContent;
  line: RouteLine;
  media: ReactNode;
  /** Paragraphs kept beside the media; the rest run in a strip below. */
  lead?: number;
};

export function Hero({ content, line, media, lead = 1 }: HeroProps) {
  const rest = content.intro.slice(lead);
  return (
    <Container className="pt-10 pb-16 md:pt-14 md:pb-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <div>
          {content.label !== content.title ? (
            <p className="mb-5 flex items-center gap-2.5 font-medium text-muted">
              <Station line={line} filled />
              {content.label}
            </p>
          ) : null}
          <h1 className="text-h1">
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
          <div className="enter-up mt-6 max-w-xl space-y-4">
            {content.intro.slice(0, lead).map((p) => (
              <p key={p} className="text-lead text-ink">
                {p}
              </p>
            ))}
          </div>
          {content.buttons.length ? (
            <CtaButtons labels={content.buttons} className="enter-up mt-8" />
          ) : null}
        </div>
        <div className="enter-scale mx-auto w-full max-w-lg lg:max-w-none">
          {media}
        </div>
      </div>
      {rest.length ? (
        <div
          className={cn(
            "mt-10 grid gap-x-10 gap-y-6 md:grid-cols-2",
            rest.length === 3 && "lg:grid-cols-3",
            rest.length > 3 && "md:[&>p:last-child:nth-child(odd)]:col-span-2",
          )}
        >
          {rest.map((p) => (
            <p key={p} className={cn("border-l-4 pl-5", lineBorder[line])}>
              {p}
            </p>
          ))}
        </div>
      ) : null}
    </Container>
  );
}
