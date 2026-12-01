import type { SectionContent } from "@/content/types";
import { Section } from "@/components/layout/Section";
import { Station } from "@/components/ui/Station";
import { Reveal } from "@/components/ui/Reveal";
import type { RouteLine } from "@/config/site";
import { sentences } from "@/lib/sentences";

export type StatementSectionProps = {
  content: SectionContent;
  line: RouteLine;
};

/** One large idea, with its supporting paragraphs offset to the right. */
export function StatementSection({ content, line }: StatementSectionProps) {
  return (
    <Section id={content.id} ruled>
      <Reveal>
        {content.label !== content.title ? (
          <p className="mb-5 flex items-center gap-2.5 font-medium text-muted">
            <Station line={line} />
            {content.label}
          </p>
        ) : null}
        <h2 className="max-w-5xl text-h1">
          {sentences(content.title).map((s) => (
            <span key={s} className="md:block">
              {s}{" "}
            </span>
          ))}
        </h2>
        <div className="mt-8 space-y-5 lg:ml-[33%] lg:max-w-2xl">
          {content.intro.map((p, i) => (
            <p key={p} className={i === 0 ? "text-lead text-ink" : undefined}>
              {p}
            </p>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
