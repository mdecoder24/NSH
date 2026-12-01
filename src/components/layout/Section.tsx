import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";

export type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  paper?: "plain" | "grid";
};

export function Section({
  id,
  children,
  className,
  paper = "plain",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "paper py-16 md:py-24",
        paper === "grid" && "paper-grid",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
