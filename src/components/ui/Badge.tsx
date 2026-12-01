import type { ReactNode } from "react";

export type BadgeProps = { children: ReactNode };

export function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex rounded-control border border-line px-2 py-1 text-small font-medium text-ink">
      {children}
    </span>
  );
}
