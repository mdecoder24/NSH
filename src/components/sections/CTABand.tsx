import type { SectionContent } from "@/content/types";
import { Section } from "@/components/layout/Section";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { Reveal } from "@/components/ui/Reveal";
import type { RouteLine } from "@/config/site";
import { lineBg } from "@/config/lines";
import { cn } from "@/lib/cn";

export type CTABandProps = {
  content: SectionContent;
  line: RouteLine;
  buttons?: string[];
};

/** End of the line: the route terminates at the page's call to action. */
export function CTABand({
  content,
  line,
  buttons = content.buttons,
}: CTABandProps) {
  return (
    <Section id={content.id}>
      <Reveal className="rounded-card bg-surface p-6 shadow-float sm:p-10 lg:p-14">
        <div aria-hidden className="relative mb-12 h-10">
          <span
            className={cn(
              "draw-x absolute inset-x-0 top-4 h-2 rounded-full",
              lineBg[line],
            )}
          />
          <span
            className={cn(
              "roll absolute left-[calc(100%-2.5rem)] size-10 rounded-full shadow-ball",
              lineBg[line],
            )}
          />
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-16">
          <h2 className="text-h1">{content.title}</h2>
          <div className="space-y-4">
            {content.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {content.outro.map((p) => (
              <p key={p} className="font-medium text-ink">
                {p}
              </p>
            ))}
          </div>
        </div>
        {buttons.length ? (
          <CtaButtons labels={buttons} className="mt-10" />
        ) : null}
      </Reveal>
    </Section>
  );
}
