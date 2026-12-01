import type { SectionContent } from "@/content/types";
import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { FeatureList } from "@/components/sections/FeatureList";
import { SectionHeading } from "@/components/sections/SectionHeading";
import type { RouteLine } from "@/config/site";

export type StackedSectionProps = {
  content: SectionContent;
  line: RouteLine;
  children?: ReactNode;
};

/** Heading above full-width content; outro set as a closing line. */
export function StackedSection({
  content,
  line,
  children,
}: StackedSectionProps) {
  return (
    <Section id={content.id} ruled>
      <SectionHeading
        label={content.label}
        title={content.title}
        intro={content.intro}
        line={line}
      />
      {content.buttons.length ? (
        <CtaButtons labels={content.buttons} className="mt-8" />
      ) : null}
      <div className="mt-12">
        {children}
        {content.items.length ? (
          <FeatureList items={content.items} line={line} columns={2} />
        ) : null}
      </div>
      {content.outro.map((p) => (
        <p
          key={p}
          className="rise mt-10 max-w-3xl text-lead font-medium text-ink"
        >
          {p}
        </p>
      ))}
    </Section>
  );
}
