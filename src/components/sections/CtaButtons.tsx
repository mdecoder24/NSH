import { ButtonLink } from "@/components/ui/ButtonLink";
import { ctaHref } from "@/config/site";
import { cn } from "@/lib/cn";

export type CtaButtonsProps = { labels: string[]; className?: string };

export function CtaButtons({ labels, className }: CtaButtonsProps) {
  return (
    <div
      className={cn("flex flex-col gap-3 sm:flex-row sm:flex-wrap", className)}
    >
      {labels.map((label, i) => (
        <ButtonLink
          key={label}
          href={ctaHref(label)}
          variant={i === 0 ? "primary" : "secondary"}
        >
          {label}
        </ButtonLink>
      ))}
    </div>
  );
}
