import type { SectionContent } from "@/content/types";
import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { FeatureList } from "@/components/sections/FeatureList";
import { Outro } from "@/components/sections/Outro";
import { SectionHeading } from "@/components/sections/SectionHeading";
import type { RouteLine } from "@/config/site";

export type SplitSectionProps = {
  content: SectionContent;
  line: RouteLine;
  media: ReactNode;
};

/** Heading, a wide photo, then the list. */
export function SplitSection({ content, line, media }: SplitSectionProps) {
  return (
    <Section id={content.id} ruled>
      <SectionHeading
        label={content.label}
        title={content.title}
        intro={content.intro}
        line={line}
      />
      <div className="mt-8 grid gap-5">
        {media}
        {content.items.length ? (
          <FeatureList items={content.items} line={line} columns={2} />
        ) : null}
      </div>
      <Outro lines={content.outro} line={line} />
      {content.buttons.length ? (
        <CtaButtons labels={content.buttons} className="mt-8" />
      ) : null}
    </Section>
  );
}
