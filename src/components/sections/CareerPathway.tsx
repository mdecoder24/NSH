import { Building2, GraduationCap, Handshake } from "lucide-react";
import { RouteStrip } from "@/components/sections/RouteStrip";

// Blueprint guideline: show the connection between students, mentors and industry professionals.
const stops = [
  { name: "Students", icon: GraduationCap },
  { name: "Mentors", icon: Handshake },
  { name: "Industry professionals", icon: Building2 },
];

export function CareerPathway() {
  return <RouteStrip stops={stops} line="mentorship" />;
}
