import type { CardContent } from "@/content/types";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { RouteLine } from "@/config/site";
import { IconBall } from "@/components/ui/IconBall";
import { cn } from "@/lib/cn";

export type IconCardGridProps = {
  cards: CardContent[];
  icons: LucideIcon[];
  line: RouteLine;
  columns?: 2 | 3 | 4;
};

const grids = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export function IconCardGrid({
  cards,
  icons,
  line,
  columns = 4,
}: IconCardGridProps) {
  return (
    <ul className={cn("grid gap-5", grids[columns])}>
      {cards.map((card, i) => {
        const Icon = icons[i];
        return (
          <li key={card.title} className="rise flex">
            <Card className={cn("flex w-full flex-col", `glow-${line}`)}>
              {Icon ? (
                <IconBall icon={Icon} line={line} className="mb-5" />
              ) : null}
              <h3 className="text-h4">{card.title}</h3>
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
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
