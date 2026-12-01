import type { SectionContent } from "@/content/types";
import { Highlight } from "@/components/hand/Highlight";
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
    <Section id={content.id} paper="grid">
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
        <div className="space-y-5">
          {content.intro.map((p, i) =>
            i === 0 ? (
              <Highlight
                key={p}
                className="font-display text-h3 leading-relaxed font-semibold text-ink"
              >
                {p}
              </Highlight>
            ) : (
              <p key={p} className="text-lead">
                {p}
              </p>
            ),
          )}
        </div>
      </div>
    </Section>
  );
}
