import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "quiet";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-canvas hover:bg-primary-deep",
  secondary:
    "border border-edge bg-canvas text-ink hover:border-ink hover:bg-mist",
  quiet:
    "bg-transparent text-primary underline decoration-line decoration-2 underline-offset-8 hover:decoration-accent px-0",
};

export function buttonStyles(
  variant: ButtonVariant = "primary",
  className?: string,
) {
  return cn(
    "rounded-control font-display text-body inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-center font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
    "focus-visible:ring-accent focus-visible:ring-offset-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    variants[variant],
    className,
  );
}
