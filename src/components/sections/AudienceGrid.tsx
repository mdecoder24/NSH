import type { CardContent } from "@/content/types";
import type { LucideIcon } from "lucide-react";
import { IconBall } from "@/components/ui/IconBall";
import { lineCycle } from "@/config/lines";

export type AudienceGridProps = { cards: CardContent[]; icons: LucideIcon[] };

/** Directory-style rows: who it is on the left, what it means for them on the right. */
export function AudienceGrid({ cards, icons }: AudienceGridProps) {
  return (
    <ul className="grid gap-3">
      {cards.map((card, i) => {
        const Icon = icons[i];
        return (
          <li key={card.title} className="rise">
            <div className="lift-card grid gap-x-10 gap-y-3 rounded-card bg-surface p-5 md:grid-cols-[1fr_1.6fr] md:items-center md:px-7 md:py-6">
              <h3 className="flex items-center gap-4 text-h3">
                {Icon ? (
                  <IconBall
                    icon={Icon}
                    line={lineCycle[i % 4] ?? "school"}
                    className="size-12"
                  />
                ) : null}
                {card.title}
              </h3>
              <div>
                {card.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
