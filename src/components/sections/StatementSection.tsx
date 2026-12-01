import type { SectionContent } from "@/content/types";
import { Section } from "@/components/layout/Section";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { SectionHeading } from "@/components/sections/SectionHeading";
import type { RouteLine } from "@/config/site";

export type StatementSectionProps = {
  content: SectionContent;
  line: RouteLine;
};

/** One idea set large: heading on the left, its paragraphs on the right. */
export function StatementSection({ content, line }: StatementSectionProps) {
  return (
    <Section id={content.id} ruled>
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.2fr_1fr]">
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
            <p
              key={p}
              className={
                i === 0
                  ? "font-display text-h3 font-semibold text-ink"
                  : undefined
              }
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
