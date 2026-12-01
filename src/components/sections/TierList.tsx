import type { CardContent } from "@/content/types";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { lineTint } from "@/config/lines";
import { membershipTypes } from "@/config/membership";
import { cn } from "@/lib/cn";

export type TierListProps = { cards: CardContent[]; icons: LucideIcon[] };

/** Membership tiers. No prices by rule (D-010); each opens the interest form with its tier selected. */
export function TierList({ cards, icons }: TierListProps) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 md:[&>li:last-child:nth-child(odd)]:col-span-2">
      {cards.map((card, i) => {
        const Icon = icons[i];
        return (
          <li key={card.title}>
            <Link
              href={`/join?type=${membershipTypes[i]?.value}`}
              className="lift group flex h-full flex-col rounded-card border border-line bg-surface p-5 md:p-6"
            >
              <span className="flex items-center justify-between">
                {Icon ? (
                  <span
                    aria-hidden
                    className={cn(
                      "inline-flex size-12 items-center justify-center rounded-card",
                      lineTint.circle,
                    )}
                  >
                    <Icon size={24} strokeWidth={1.75} />
                  </span>
                ) : null}
                <ArrowRight
                  size={24}
                  strokeWidth={1.75}
                  aria-hidden
                  className="text-muted transition group-hover:translate-x-1 group-hover:text-growth"
                />
              </span>
              <h3 className="mt-4 text-h3">{card.title}</h3>
              {card.text.map((t) => (
                <p key={t} className="mt-2">
                  {t}
                </p>
              ))}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
