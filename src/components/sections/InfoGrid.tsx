import type { CardContent } from "@/content/types";
import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { lineText } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type InfoGridProps = {
  cards: CardContent[];
  icons: LucideIcon[];
  line: RouteLine;
};

const tilts = [-0.8, 0.6, -0.4, 0.9, -0.6, 0.4, 0.7];

/** Ruled index cards laid out on the desk, none of them quite straight. */
export function InfoGrid({ cards, icons, line }: InfoGridProps) {
  return (
    <ul className="flex flex-wrap justify-center gap-5 md:gap-6">
      {cards.map((card, i) => {
        const Icon = icons[i];
        return (
          <li
            key={card.title}
            className="rise w-full md:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)]"
          >
            <div
              className="index-card flex h-full flex-col px-6 pt-2 pb-7"
              style={{ "--tilt": tilts[i % tilts.length] } as CSSProperties}
            >
              <div className="flex h-21 items-center gap-4">
                {Icon ? (
                  <Icon
                    size={34}
                    strokeWidth={1.75}
                    aria-hidden
                    className={cn("shrink-0", lineText[line])}
                  />
                ) : null}
                <h3 className="text-h4 leading-snug">{card.title}</h3>
              </div>
              <div className="pt-2 leading-7">
                {card.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {card.items.length ? (
                  <ul className="list-disc pl-5">
                    {card.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
