import type { ReactNode } from "react";
import { Tilt } from "@/components/ui/Tilt";
import { cn } from "@/lib/cn";

export type CardProps = { children: ReactNode; className?: string };

export function Card({ children, className }: CardProps) {
  return (
    <Tilt className={cn("lift-card rounded-card bg-surface p-6", className)}>
      {children}
    </Tilt>
  );
}
