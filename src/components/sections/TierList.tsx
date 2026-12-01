import type { CardContent } from "@/content/types";
import { RowList } from "@/components/sections/RowList";
import { membershipTypes } from "@/config/membership";

export type TierListProps = { cards: CardContent[] };

/** Membership tiers. No prices by rule (D-010); each opens the interest form with its tier selected. */
export function TierList({ cards }: TierListProps) {
  return (
    <RowList
      cards={cards}
      hrefs={cards.map((_, i) => `/join?type=${membershipTypes[i]?.value}`)}
    />
  );
}
