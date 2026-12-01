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

/** The page's closing call to action. */
export function CTABand({
  content,
  line,
  buttons = content.buttons,
}: CTABandProps) {
  return (
    <section id={content.id} className="py-16 md:py-24">
      <Container>
        <div
          className={cn(
            "grid gap-x-16 gap-y-6 rounded-panel p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:p-14",
            linePanel[line],
          )}
        >
          <div>
            <h2 className="text-h1">{content.title}</h2>
            {buttons.length ? (
              <CtaButtons
                labels={buttons}
                panel
                className="mt-8 max-lg:hidden"
              />
            ) : null}
          </div>
          <div className="space-y-3">
            {[...content.intro, ...content.outro].map((p) => (
              <p key={p} className="text-lead">
                {p}
              </p>
            ))}
          </div>
          {buttons.length ? (
            <CtaButtons labels={buttons} panel className="lg:hidden" />
          ) : null}
        </div>
      </Container>
    </section>
  );
}
