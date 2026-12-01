import type { ComponentPropsWithRef } from "react";
import { fieldStyles } from "@/components/ui/fieldStyles";
import { cn } from "@/lib/cn";

export type TextareaProps = ComponentPropsWithRef<"textarea">;

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea className={cn(fieldStyles, "min-h-36", className)} {...props} />
  );
}
