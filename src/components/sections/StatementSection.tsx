import type { SectionContent } from "@/content/types";
import { Section } from "@/components/layout/Section";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { lineBg } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type StatementSectionProps = {
  content: SectionContent;
  line: RouteLine;
};

/** One idea in a raised panel: heading on the left, its paragraphs on the right. */
export function StatementSection({ content, line }: StatementSectionProps) {
  return (
    <Section id={content.id} ruled>
      <div className="relative grid gap-6 overflow-hidden rounded-card border border-line bg-surface p-6 md:p-10 lg:grid-cols-2 lg:gap-12">
        <span
          aria-hidden
          className={cn("draw-x absolute inset-x-0 top-0 h-1.5", lineBg[line])}
        />
        <div>
          <SectionHeading
            label={content.label}
            title={content.title}
            line={line}
          />
          {content.buttons.length ? (
            <CtaButtons labels={content.buttons} className="mt-8" />
          ) : null}
        </div>
        <div className="space-y-4">
          {content.intro.map((p, i) => (
            <p key={p} className={i === 0 ? "text-lead text-ink" : undefined}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
