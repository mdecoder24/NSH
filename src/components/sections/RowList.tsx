import type { CardContent } from "@/content/types";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type RowListProps = {
  cards: CardContent[];
  /** One destination per row, when rows are links. */
  hrefs?: string[];
};

/** Large typographic rows: name on the left, description on the right. */
export function RowList({ cards, hrefs }: RowListProps) {
  return (
    <ul className="border-b border-line">
      {cards.map((card, i) => {
        const href = hrefs?.[i];
        const row = (
          <>
            <h3 className="text-h3 transition group-hover:translate-x-2 group-hover:text-primary">
              {card.title}
            </h3>
            <div className="flex items-start justify-between gap-6">
              <div>
                {card.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              {href ? (
                <ArrowRight
                  size={24}
                  strokeWidth={1.75}
                  aria-hidden
                  className="shrink-0 text-primary transition group-hover:translate-x-2"
                />
              ) : null}
            </div>
          </>
        );
        const grid =
          "group grid gap-x-12 gap-y-2 border-t border-line py-6 md:grid-cols-[1fr_1.2fr] md:py-7";
        return (
          <li key={card.title} className="rise">
            {href ? (
              <Link href={href} className={grid}>
                {row}
              </Link>
            ) : (
              <div className={cn(grid)}>{row}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
