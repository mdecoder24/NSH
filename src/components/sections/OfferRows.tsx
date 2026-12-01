import type { CardContent } from "@/content/types";
import type { LucideIcon } from "lucide-react";
import { IconBall } from "@/components/ui/IconBall";
import { FeatureList } from "@/components/sections/FeatureList";
import type { RouteLine } from "@/config/site";

export type OfferRowsProps = {
  cards: CardContent[];
  icons: LucideIcon[];
  line: RouteLine;
};

/** Numbered catalogue rows; the numbers come from the blueprint. */
export function OfferRows({ cards, icons, line }: OfferRowsProps) {
  return (
    <ol className="-mx-4 md:-mx-6">
      {cards.map((card, i) => {
        const Icon = icons[i];
        return (
          <li key={card.title} className="rise">
            <div className="row-lift grid gap-x-8 gap-y-3 bg-surface px-4 py-8 md:grid-cols-[3rem_1fr_1.5fr] md:px-6">
              <span className="font-display text-h4 font-semibold text-muted tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="flex items-center gap-4 self-start text-h3">
                {Icon ? (
                  <IconBall icon={Icon} line={line} className="size-12" />
                ) : null}
                {card.title}
              </h3>
              <div className="space-y-4">
                {card.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {card.items.length ? (
                  <FeatureList items={card.items} line={line} />
                ) : null}
              </div>
            </div>
            <hr className="mx-4 border-line md:mx-6" />
          </li>
        );
      })}
    </ol>
  );
}
