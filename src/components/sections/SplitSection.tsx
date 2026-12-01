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
  /** Photo on the right. */
  flip?: boolean;
  /** The list names gaps, so it is not ticked off. */
  gaps?: boolean;
};

/** A taped photo that stays beside the writing while you read. */
export function SplitSection({
  content,
  line,
  media,
  flip,
  gaps,
}: SplitSectionProps) {
  return (
    <Section id={content.id}>
      <div className="grid gap-x-20 gap-y-12 lg:grid-cols-2 lg:items-start">
        <div
          className={
            flip
              ? "rise lg:sticky lg:top-44 lg:order-2"
              : "rise lg:sticky lg:top-44"
          }
        >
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
            <FeatureList
              items={content.items}
              line={line}
              mark={gaps ? "arrow" : "tick"}
              className="mt-8"
            />
          ) : null}
          <Outro lines={content.outro} />
          {content.buttons.length ? (
            <CtaButtons labels={content.buttons} className="mt-10" />
          ) : null}
        </div>
      </div>
    </Section>
  );
}
