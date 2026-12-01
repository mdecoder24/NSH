import {
  BookOpen,
  Briefcase,
  Building2,
  GraduationCap,
  Handshake,
  HeartHandshake,
  LineChart,
  Rocket,
} from "lucide-react";
import { about } from "@/content/about";
import { skillupCircle } from "@/content/skillup-circle";
import { Section } from "@/components/layout/Section";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { bharatHeading } from "@/config/site";

const people = (skillupCircle.idea.intro[0] ?? "")
  .split("→")
  .map((p) => p.trim());
const icons = [
  GraduationCap,
  Handshake,
  BookOpen,
  Briefcase,
  Rocket,
  LineChart,
  Building2,
  HeartHandshake,
];

/** Bharat 2047 (D-023): heading requested by the owner, every other word from the blueprint. */
export function BharatSection() {
  return (
    <Section id="bharat-2047">
      <div className="panel grid gap-10 rounded-panel bg-fill-economy p-7 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16 lg:p-14">
        <div>
          <span
            aria-hidden
            className="mb-6 flex h-1.5 w-24 overflow-hidden rounded-full"
          >
            <span className="flex-1 bg-fill-mentorship" />
            <span className="flex-1 bg-onfill/90" />
            <span className="flex-1 bg-fill-circle" />
          </span>
          <h2 className="text-display">{bharatHeading}</h2>
          <p className="mt-5 text-lead">{about.vision.intro[1]}</p>
          <CtaButtons
            labels={["Join SkillUp Circle", "Become a Mentor"]}
            panel
            className="mt-8"
          />
        </div>
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
          {people.map((person, i) => {
            const Icon = icons[i] ?? GraduationCap;
            return (
              <li
                key={person}
                className="flex flex-col gap-3 rounded-card bg-onfill/10 p-4 font-display font-semibold lg:flex-row lg:items-center"
              >
                <Icon
                  size={26}
                  strokeWidth={1.75}
                  aria-hidden
                  className="shrink-0 text-fill-mentorship"
                />
                {person}
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
