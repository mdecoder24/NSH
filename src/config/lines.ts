import type { RouteLine } from "@/config/site";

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

/** Solid panels (D-026). */
export const linePanel: Record<RouteLine, string> = {
  school: "panel bg-fill-school",
  mentorship: "panel panel-mentorship bg-fill-mentorship",
  circle: "panel bg-fill-circle",
  economy: "panel bg-fill-economy",
};

/** Soft tint with readable text, for icons and callouts. */
export const lineTint: Record<RouteLine, string> = {
  school: "bg-primary/10 text-primary",
  mentorship: "bg-accent/20 text-ink",
  circle: "bg-growth/10 text-growth",
  economy: "bg-ink/10 text-ink",
};
