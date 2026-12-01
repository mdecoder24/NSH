import type { RouteLine } from "@/config/site";

/** Order used when a list cycles through the four colours. */
export const lineCycle: RouteLine[] = [
  "school",
  "mentorship",
  "circle",
  "economy",
];

export const lineText: Record<RouteLine, string> = {
  school: "text-primary",
  mentorship: "text-accent",
  circle: "text-growth",
  economy: "text-ink",
};

export const lineBg: Record<RouteLine, string> = {
  school: "bg-primary",
  mentorship: "bg-accent",
  circle: "bg-growth",
  economy: "bg-ink",
};

export const lineBorder: Record<RouteLine, string> = {
  school: "border-primary",
  mentorship: "border-accent",
  circle: "border-growth",
  economy: "border-ink",
};
