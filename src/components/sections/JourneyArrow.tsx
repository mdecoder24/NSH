import { Briefcase, Lightbulb, TrendingUp, Wallet, Wrench } from "lucide-react";
import { RouteStrip } from "@/components/sections/RouteStrip";

// Labels from the blueprint's design guideline: Skills → Opportunities → Projects → Earnings → Growth.
const stops = [
  { name: "Skills", icon: Wrench },
  { name: "Opportunities", icon: Lightbulb },
  { name: "Projects", icon: Briefcase },
  { name: "Earnings", icon: Wallet },
  { name: "Growth", icon: TrendingUp },
];

export function JourneyArrow() {
  return <RouteStrip stops={stops} line="economy" rising />;
}
