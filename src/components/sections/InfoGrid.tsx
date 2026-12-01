import type { CardContent } from "@/content/types";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { IconBall } from "@/components/ui/IconBall";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type InfoGridProps = {
  cards: CardContent[];
  icons: LucideIcon[];
  line: RouteLine;
  columns?: 2 | 3;
};

/** The one card grid of the site. A lone last card fills its row. */
export function InfoGrid({ cards, icons, line, columns = 2 }: InfoGridProps) {
  const wide = columns === 2;
  return (
    <ul
      className={cn(
        "grid gap-5 md:grid-cols-2",
        wide
          ? "md:[&>li:last-child:nth-child(odd)]:col-span-2"
          : "lg:grid-cols-3",
      )}
    >
      {cards.map((card, i) => {
        const Icon = icons[i];
        return (
          <li key={card.title} className="rise flex">
            <Card
              className={cn(
                "flex w-full gap-5",
                !wide && "flex-col",
                `glow-${line}`,
              )}
            >
              {Icon ? (
                <IconBall icon={Icon} line={line} className="size-12" />
              ) : null}
              <div className="min-w-0">
                <h3
                  className={cn(
                    "text-h4",
                    Icon && wide && "flex min-h-12 items-center",
                  )}
                >
                  {card.title}
                </h3>
                {card.text.map((t) => (
                  <p key={t} className="mt-1.5">
                    {t}
                  </p>
                ))}
                {card.items.length ? (
                  <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-edge">
                    {card.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
