import type { CardContent } from "@/content/types";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IconBadge } from "@/components/ui/IconBadge";
import { cn } from "@/lib/cn";
import { membershipTypes } from "@/config/membership";

export type TierListProps = { cards: CardContent[]; icons: LucideIcon[] };

/** Membership tiers. No prices by rule (D-010); each opens the interest form with its tier selected. */
export function TierList({ cards, icons }: TierListProps) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {cards.map((card, i) => {
        const Icon = icons[i];
        const type = membershipTypes[i]?.value;
        return (
          <li
            key={card.title}
            className={cn("rise", i < 3 ? "lg:col-span-2" : "lg:col-span-3")}
          >
            <Link
              href={`/join?type=${type}`}
              className="group lift-card flex h-full flex-col rounded-card bg-surface p-6"
            >
              {Icon ? <IconBadge icon={Icon} line="circle" /> : null}
              <h3 className="mt-4 text-h4">{card.title}</h3>
              {card.text.map((t) => (
                <p key={t} className="mt-2 flex-1">
                  {t}
                </p>
              ))}
              <ArrowRight
                size={24}
                strokeWidth={1.75}
                aria-hidden
                className="mt-5 text-primary transition group-hover:translate-x-1"
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
