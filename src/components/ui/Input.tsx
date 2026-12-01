import type { ComponentPropsWithRef } from "react";
import { fieldStyles } from "@/components/ui/fieldStyles";
import { cn } from "@/lib/cn";

export type InputProps = ComponentPropsWithRef<"input">;

export function Input({ className, ...props }: InputProps) {
  return (
    <input className={cn(fieldStyles, "min-h-12", className)} {...props} />
  );
}
