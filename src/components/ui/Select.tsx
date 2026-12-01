import type { ComponentPropsWithRef } from "react";
import { fieldStyles } from "@/components/ui/fieldStyles";
import { cn } from "@/lib/cn";

export type SelectProps = ComponentPropsWithRef<"select">;

export function Select({ className, ...props }: SelectProps) {
  return (
    <select className={cn(fieldStyles, "min-h-12", className)} {...props} />
  );
}
