import { cn } from "@/lib/cn";
import { Scrub } from "@/components/hand/Scrub";

export type HighlightProps = { children: string; className?: string };

/** A line the highlighter runs over as you reach it. */
export function Highlight({ children, className }: HighlightProps) {
  return (
    <Scrub as="span" className={cn("block", className)}>
      <span className="hl">{children}</span>
    </Scrub>
  );
}
