import type { SectionContent } from "@/content/types";
import type { ReactNode } from "react";
import { Doodle, type DoodleKind } from "@/components/hand/Doodle";
import { Highlight } from "@/components/hand/Highlight";
import { Mark } from "@/components/hand/Mark";
import { Container } from "@/components/layout/Container";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { lineText } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";
import { lastWords } from "@/lib/lastWords";
import { sentences } from "@/lib/sentences";

export type HeroProps = {
  content: SectionContent;
  line: RouteLine;
  media: ReactNode;
  /** Paragraphs kept beside the photo; the rest follow below. */
  lead?: number;
};

const doodles: Record<RouteLine, DoodleKind> = {
  school: "book",
  mentorship: "talk",
  circle: "ring",
  economy: "growth",
};

/** First page of the chapter: title on squared paper, photo taped beside it. */
export function Hero({ content, line, media, lead = 1 }: HeroProps) {
  const [first, ...others] = content.intro.slice(lead);
  const lines = sentences(content.title);
  return (
    <>
      <div className="paper paper-grid">
        <Container className="grid items-center gap-x-16 gap-y-14 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr]">
          <div>
            {content.label !== content.title ? (
              <p
                className={cn(
                  "enter-up mb-4 font-hand text-h3",
                  line === "mentorship" ? "text-ink" : lineText[line],
                )}
              >
                {content.label}
              </p>
            ) : null}
            <h1 className="text-h1">
              {lines.map((s, i) => {
                const [head, tail] = lastWords(s, 1);
                return (
                  <span key={s} className="inline-block md:block">
                    {i === lines.length - 1 ? (
                      <>
                        {head}
                        <Mark kind="underline" delay={1}>
                          {tail}
                        </Mark>
                      </>
                    ) : (
                      s
                    )}{" "}
                  </span>
                );
              })}
            </h1>
            <div className="enter-up mt-9 max-w-xl space-y-3">
              {content.intro.slice(0, lead).map((p) => (
                <p key={p} className="text-lead">
                  {p}
                </p>
              ))}
            </div>
            {content.buttons.length ? (
              <CtaButtons labels={content.buttons} className="enter-up mt-9" />
            ) : null}
          </div>
          <div className="land relative mx-auto w-full max-w-xl">
            {media}
            <Doodle
              kind={doodles[line]}
              className={cn(
                "absolute -bottom-12 -left-6 hidden w-32 rotate-[-8deg] sm:block lg:-left-14 lg:w-40",
                "bg-canvas p-3 shadow-card",
                lineText[line],
              )}
            />
          </div>
        </Container>
      </div>
      {first ? (
        <Container className="py-14 md:py-20">
          <Highlight className="max-w-5xl font-display text-h2 leading-snug font-bold text-ink">
            {first}
          </Highlight>
          {others.length ? (
            <div
              className={cn(
                "mt-10 grid gap-x-16 gap-y-5",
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
