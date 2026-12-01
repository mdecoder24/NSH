import type { CardContent } from "@/content/types";
import { memberIcons } from "@/components/sections/memberIcons";
import { IconBall } from "@/components/ui/IconBall";
import { lineCycle } from "@/config/lines";

export type MemberCardsProps = { cards: CardContent[] };

export function MemberCards({ cards }: MemberCardsProps) {
  return (
    <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, i) => {
        const Icon = memberIcons[i];
        return (
          <li key={card.title} className="rise flex gap-5">
            {Icon ? (
              <IconBall icon={Icon} line={lineCycle[i % 4] ?? "circle"} />
            ) : null}
            <div>
              <h3 className="text-h4">{card.title}</h3>
              {card.text.map((t) => (
                <p key={t} className="mt-1">
                  {t}
                </p>
              ))}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
