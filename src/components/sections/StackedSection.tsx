import type { SectionContent } from "@/content/types";
import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { FeatureList } from "@/components/sections/FeatureList";
import { Outro } from "@/components/sections/Outro";
import { SectionHeading } from "@/components/sections/SectionHeading";
import type { RouteLine } from "@/config/site";

export type StackedSectionProps = {
  content: SectionContent;
  line: RouteLine;
  children?: ReactNode;
  paper?: "plain" | "grid";
};

/** Heading above full-width content, on squared paper. */
export function StackedSection({
  content,
  line,
  children,
  paper = "grid",
}: StackedSectionProps) {
  return (
    <Section id={content.id} paper={paper}>
      <SectionHeading
        label={content.label}
        title={content.title}
        intro={content.intro}
        line={line}
        wide
      />
      <div className="mt-10 grid gap-5 md:mt-12">
        {children}
        {content.items.length ? (
          <FeatureList items={content.items} line={line} columns={2} />
        ) : null}
      </div>
      <Outro lines={content.outro} />
      {content.buttons.length ? (
        <CtaButtons labels={content.buttons} className="mt-8" />
      ) : null}
    </Section>
  );
}
