import type { SectionContent } from "@/content/types";
import { Scrub } from "@/components/hand/Scrub";
import { Container } from "@/components/layout/Container";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { linePanel } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type CTABandProps = {
  content: SectionContent;
  line: RouteLine;
  buttons?: string[];
};

/** The last page: torn paper, and a paper plane that takes off as you arrive. */
export function CTABand({
  content,
  line,
  buttons = content.buttons,
}: CTABandProps) {
  return (
    <section id={content.id} className="mt-8 overflow-x-clip">
      <Scrub>
        <svg
          viewBox="0 0 1200 260"
          aria-hidden
          fill="none"
          className="mx-auto block w-full max-w-7xl overflow-visible"
        >
          <path
            d="M-60 190 C180 210 250 60 420 90 C560 116 520 230 420 196 C330 160 520 20 760 70 C920 104 1040 60 1290 -40"
            stroke="var(--color-edge)"
            strokeWidth={3}
            strokeDasharray="4 14"
            strokeLinecap="round"
          />
          <g className="plane">
            <path
              d="M-34 -26 L44 0 L-34 26 L-20 0 Z"
              fill="var(--color-print)"
              stroke="var(--color-fill-school)"
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <path
              d="M-20 0 L44 0"
              stroke="var(--color-fill-school)"
              strokeWidth={4}
            />
          </g>
        </svg>
        <div className={cn("relative", linePanel[line])}>
          <svg
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
            aria-hidden
            className="absolute inset-x-0 bottom-full -mb-px h-8 w-full"
          >
            <path
              fill={`var(--color-fill-${line})`}
              d="M0 40 V22 L38 14 70 24 118 10 160 20 214 8 262 22 300 14 352 26 410 12 452 20 508 6 560 18 612 10 664 24 720 12 770 22 828 8 880 20 930 12 988 26 1040 14 1092 22 1140 10 1200 20 V40 Z"
            />
          </svg>
          <Container className="grid gap-x-16 gap-y-8 pt-14 pb-20 md:pt-16 md:pb-24 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <h2 className="text-h1">{content.title}</h2>
            <div className="space-y-3">
              {[...content.intro, ...content.outro].map((p) => (
                <p key={p} className="text-lead">
                  {p}
                </p>
              ))}
            </div>
            {buttons.length ? <CtaButtons labels={buttons} panel /> : null}
          </Container>
        </div>
      </Scrub>
    </section>
  );
}
