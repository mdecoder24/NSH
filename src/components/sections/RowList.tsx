import type { CardContent } from "@/content/types";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type RowListProps = {
  cards: CardContent[];
  hrefs: string[];
};

/** Large rows that are links; the highlighter follows the pointer. */
export function RowList({ cards, hrefs }: RowListProps) {
  return (
    <ul className="border-t-2 border-rule">
      {cards.map((card, i) => (
        <li key={card.title} className="rise border-b-2 border-rule">
          <Link
            href={hrefs[i] ?? "/join"}
            className="group grid gap-x-12 gap-y-2 py-7 md:grid-cols-[1fr_1.2fr]"
          >
            <h3 className="text-h3">
              <span className="hl-hover">{card.title}</span>
            </h3>
            <div className="flex items-start justify-between gap-6">
              <div>
                {card.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <ArrowRight
                size={26}
                strokeWidth={2}
                aria-hidden
                className="shrink-0 text-primary transition group-hover:translate-x-2"
              />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
