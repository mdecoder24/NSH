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

/** A large slanted photo beside the text; sides alternate down the page. */
export function SplitSection({ content, line, media }: SplitSectionProps) {
  return (
    <Section id={content.id} ruled className="split">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2 lg:items-start">
        <div className="split-media slant rise max-lg:!order-none lg:sticky lg:top-40">
          {media}
        </div>
        <div>
          <SectionHeading
            label={content.label}
            title={content.title}
            intro={content.intro}
            line={line}
          />
          {content.items.length ? (
            <FeatureList items={content.items} line={line} className="mt-8" />
          ) : null}
          <Outro lines={content.outro} />
          {content.buttons.length ? (
            <CtaButtons labels={content.buttons} className="mt-8" />
          ) : null}
        </div>
      </div>
    </Section>
  );
}
