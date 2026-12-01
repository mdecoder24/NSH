import type { LucideIcon } from "lucide-react";
import { lineBg } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type IconBallProps = {
  icon: LucideIcon;
  line: RouteLine;
  className?: string;
};

/** The glossy ball of the 3D scenes, carrying an icon. Decorative. */
export function IconBall({ icon: Icon, line, className }: IconBallProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "ball inline-flex size-14 shrink-0 items-center justify-center rounded-full",
        lineBg[line],
        line === "mentorship" ? "text-ink" : "text-canvas",
        className,
      )}
    >
      <Icon size={24} strokeWidth={1.75} />
    </span>
  );
}
