import type { SectionContent } from "@/content/types";
import type { ReactNode } from "react";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { FeatureList } from "@/components/sections/FeatureList";
import { Outro } from "@/components/sections/Outro";
import { lineBg } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type SectionBoxProps = {
  content: SectionContent;
  line: RouteLine;
  /** Photo under the title. */
  media?: ReactNode;
  children?: ReactNode;
};

/** One section, one box: title on the left, content on the right (UI_PLAN). */
export function SectionBox({
  content,
  line,
  media,
  children,
}: SectionBoxProps) {
  const { label, title, intro, items, outro, buttons } = content;
  return (
    <section
      id={content.id}
      className="scroll-mt-40 rounded-panel border border-line bg-surface p-5 shadow-card sm:p-8 lg:p-12"
    >
      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[20rem_minmax(0,1fr)] xl:grid-cols-[23rem_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-44 lg:self-start">
          <span
            aria-hidden
            className={cn("mb-5 block h-1.5 w-10 rounded-full", lineBg[line])}
          />
          {label && label !== title ? (
            <p className="mb-2 font-semibold text-muted">{label}</p>
          ) : null}
          <h2 className="text-h2">{title}</h2>
          {media ? <div className="mt-6">{media}</div> : null}
        </div>
        <div className="grid content-start gap-6">
          {intro.length ? (
            <div className="space-y-3">
              {intro.map((p, i) => (
                <p
                  key={p}
                  className={i === 0 ? "text-lead text-ink" : undefined}
                >
                  {p}
                </p>
              ))}
            </div>
          ) : null}
          {children}
          {items.length ? <FeatureList items={items} line={line} /> : null}
          <Outro lines={outro} line={line} />
          {buttons.length ? <CtaButtons labels={buttons} /> : null}
        </div>
      </div>
    </section>
  );
}
