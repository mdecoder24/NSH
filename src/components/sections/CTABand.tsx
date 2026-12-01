import type { SectionContent } from "@/content/types";
import { Container } from "@/components/layout/Container";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { linePanel } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type CTABandProps = {
  content: SectionContent;
  line: RouteLine;
  buttons?: string[];
};

/** The page's closing call to action: its colour with a slanted top edge. */
export function CTABand({
  content,
  line,
  buttons = content.buttons,
}: CTABandProps) {
  return (
    <section
      id={content.id}
      className={cn(
        "slant mt-8 pt-32 pb-20 [--drop:5rem] md:pt-40 md:pb-28",
        linePanel[line],
      )}
    >
      <Container className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h2 className="text-h1">{content.title}</h2>
        <div className="space-y-4">
          {[...content.intro, ...content.outro].map((p) => (
            <p key={p} className="text-lead">
              {p}
            </p>
          ))}
        </div>
        {buttons.length ? <CtaButtons labels={buttons} panel /> : null}
      </Container>
    </section>
  );
}
