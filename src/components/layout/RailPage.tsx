import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { SectionRail } from "@/components/layout/SectionRail";
import type { RouteLine } from "@/config/site";

export type RailPageProps = {
  sections: { id: string; label: string; title: string }[];
  line: RouteLine;
  children: ReactNode;
};

/** Section map on the left, sections on the right (D-021). */
export function RailPage({ sections, line, children }: RailPageProps) {
  const items = sections.map((s) => ({ id: s.id, label: s.label || s.title }));
  return (
    <Container className="xl:grid xl:grid-cols-[13rem_minmax(0,1fr)] xl:gap-16">
      <SectionRail items={items} line={line} />
      <div className="min-w-0 pt-10 xl:pt-0 [&>section>div]:px-0">
        {children}
      </div>
    </Container>
  );
}
