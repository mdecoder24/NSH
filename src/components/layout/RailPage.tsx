import type { ReactNode } from "react";
import { SectionRail } from "@/components/layout/SectionRail";
import type { RouteLine } from "@/config/site";

export type RailPageProps = {
  sections: { id: string; label: string; title: string }[];
  line: RouteLine;
  children: ReactNode;
};

/** A sticky bar of section links above the page's sections. */
export function RailPage({ sections, line, children }: RailPageProps) {
  const items = sections.map((s) => ({ id: s.id, label: s.label || s.title }));
  return (
    <div>
      <SectionRail items={items} line={line} />
      <div className="pt-16 md:pt-24">{children}</div>
    </div>
  );
}
