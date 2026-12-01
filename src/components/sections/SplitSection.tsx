import type { SectionContent } from "@/content/types";
import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { FeatureList } from "@/components/sections/FeatureList";
import { SectionHeading } from "@/components/sections/SectionHeading";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type SplitSectionProps = {
  content: SectionContent;
  line: RouteLine;
  children?: ReactNode;
  media?: ReactNode;
};

/** Heading column that stays in view beside a ruled list. */
export function SplitSection({
  content,
  line,
  children,
  media,
}: SplitSectionProps) {
  return (
    <Section id={content.id} ruled>
      <div className="grid gap-10 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-20">
        <div className={cn(!media && "lg:row-span-2")}>
          <div className={cn(!media && "lg:sticky lg:top-28")}>
            <SectionHeading
              label={content.label}
              title={content.title}
              intro={content.intro}
              line={line}
            />
            {content.buttons.length ? (
              <CtaButtons labels={content.buttons} className="mt-8" />
            ) : null}
          </div>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {content.items.length ? (
            <FeatureList items={content.items} line={line} />
          ) : null}
          {children}
          {content.outro.map((p) => (
            <p key={p} className="mt-8 text-lead font-medium text-ink">
              {p}
            </p>
          ))}
        </div>
        {media}
      </div>
    </Section>
  );
}
