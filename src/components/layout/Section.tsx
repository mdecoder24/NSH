import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";

export type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  ruled?: boolean;
};

export function Section({ id, children, className, ruled }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-16 md:py-24", ruled && "pt-0 md:pt-0", className)}
    >
      <Container>
        {ruled ? <hr className="mb-16 border-line md:mb-24" /> : null}
        {children}
      </Container>
    </section>
  );
}
