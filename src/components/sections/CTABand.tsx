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

/** The page's closing call to action. */
export function CTABand({
  content,
  line,
  buttons = content.buttons,
}: CTABandProps) {
  return (
    <Section id={content.id}>
      <Reveal className="rounded-card border border-line bg-surface shadow-card p-6 sm:p-10 lg:p-14">
        <span
          aria-hidden
          className={cn("mb-8 block h-1.5 w-20 rounded-full", lineBg[line])}
        />
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-16">
          <h2 className="text-h2">{content.title}</h2>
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
