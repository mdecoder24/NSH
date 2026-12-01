import { cn } from "@/lib/cn";

export type ButtonVariant =
  "primary" | "secondary" | "quiet" | "panel" | "panelLine";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-canvas hover:bg-primary-deep",
  secondary:
    "border border-edge bg-canvas text-ink hover:border-ink hover:bg-mist",
  panel: "btn-panel",
  panelLine: "btn-panel-line",
  quiet:
    "bg-transparent text-primary underline decoration-line decoration-2 underline-offset-8 hover:decoration-accent px-0",
};

export function buttonStyles(
  variant: ButtonVariant = "primary",
  className?: string,
) {
  return cn(
    "rounded-control font-display text-body inline-flex min-h-13 items-center justify-center gap-2 px-7 py-3 text-center font-bold transition disabled:cursor-not-allowed disabled:opacity-60",
    "focus-visible:ring-accent focus-visible:ring-offset-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    variants[variant],
    className,
  );
}
