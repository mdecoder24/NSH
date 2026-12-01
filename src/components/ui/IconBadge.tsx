import type { LucideIcon } from "lucide-react";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type IconBadgeProps = {
  icon: LucideIcon;
  line: RouteLine;
  className?: string;
};

const tint: Record<RouteLine, string> = {
  school: "bg-primary/10 text-primary",
  mentorship: "bg-accent/20 text-ink",
  circle: "bg-growth/10 text-growth",
  economy: "bg-ink/10 text-ink",
};

/** A flat tinted circle carrying an icon. Decorative. */
export function IconBadge({ icon: Icon, line, className }: IconBadgeProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-full",
        tint[line],
        className,
      )}
    >
      <Icon size={24} strokeWidth={1.75} />
    </span>
  );
}
