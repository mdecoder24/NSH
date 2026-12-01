import type { CardContent } from "@/content/types";
import type { LucideIcon } from "lucide-react";
import { lineTint } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type InfoGridProps = {
  cards: CardContent[];
  icons: LucideIcon[];
  line: RouteLine;
  columns?: 2 | 3;
  className?: string;
};

/** Icon tiles of equal height. A lone last tile fills its row. */
export function InfoGrid({
  cards,
  icons,
  line,
  columns = 2,
  className,
}: InfoGridProps) {
  return (
    <ul
      className={cn(
        "grid gap-4 md:grid-cols-2",
        columns === 3
          ? "lg:grid-cols-3 lg:[&>li:last-child:nth-child(3n+1)]:col-span-3 max-lg:md:[&>li:last-child:nth-child(odd)]:col-span-2"
          : "md:[&>li:last-child:nth-child(odd)]:col-span-2",
        className,
      )}
    >
      {cards.map((card, i) => {
        const Icon = icons[i];
        return (
          <li
            key={card.title}
            className="rounded-card border border-line bg-surface p-5 md:p-6"
          >
            {Icon ? (
              <span
                aria-hidden
                className={cn(
                  "mb-4 inline-flex size-12 items-center justify-center rounded-card",
                  lineTint[line],
                )}
              >
                <Icon size={24} strokeWidth={1.75} />
              </span>
            ) : null}
            <h3 className="text-h3">{card.title}</h3>
            {card.text.map((t) => (
              <p key={t} className="mt-2">
                {t}
              </p>
            ))}
            {card.items.length ? (
              <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-edge">
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
