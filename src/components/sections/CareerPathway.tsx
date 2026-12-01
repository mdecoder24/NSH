import { GraduationCap, Handshake, Building2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

// Blueprint guideline: show the connection between students, mentors and industry professionals.
const people = [
  { name: "Students", icon: GraduationCap },
  { name: "Mentors", icon: Handshake },
  { name: "Industry professionals", icon: Building2 },
];

export function CareerPathway() {
  return (
    <Reveal>
      <figure aria-label="Students connect to mentors, and mentors connect to industry professionals">
        <svg viewBox="0 0 1200 220" aria-hidden className="route-draw w-full">
          <g
            fill="none"
            strokeWidth={8}
            strokeLinejoin="round"
            stroke="currentColor"
          >
            <path
              className="text-primary"
              d="M40 106 H210 L276 40 H364 L430 106 H600"
            />
            <path
              className="text-growth"
              d="M40 114 H210 L276 180 H364 L430 114 H600"
            />
            <path
              className="text-primary"
              d="M600 106 H770 L836 40 H924 L990 106 H1160"
            />
            <path
              className="text-growth"
              d="M600 114 H770 L836 180 H924 L990 114 H1160"
            />
            <path className="text-accent" d="M40 110 H1160" />
          </g>
          {[40, 600, 1160].map((x) => (
            <circle
              key={x}
              cx={x}
              cy={110}
              r={32}
              className="text-ink"
              fill="white"
              stroke="currentColor"
              strokeWidth={8}
            />
          ))}
          {[
            [320, 40, "text-primary"],
            [320, 180, "text-growth"],
            [880, 40, "text-primary"],
            [880, 180, "text-growth"],
          ].map(([cx, cy, c]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r={12}
              fill="white"
              className={String(c)}
              stroke="currentColor"
              strokeWidth={7}
            />
          ))}
        </svg>
        <ul className="grid grid-cols-3 gap-2">
          {people.map(({ name, icon: Icon }, i) => (
            <li
              key={name}
              className={
                i === 0 ? "text-left" : i === 1 ? "text-center" : "text-right"
              }
            >
              <Icon
                size={28}
                strokeWidth={1.75}
                aria-hidden
                className="inline-block text-primary"
              />
              <span className="mt-1 block font-display font-bold text-ink">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </figure>
    </Reveal>
  );
}
