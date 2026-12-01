import {
  ArrowRight,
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
import { Scene3D } from "@/components/three/Scene3D";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { IconBall } from "@/components/ui/IconBall";
import { bharatHeading, ctaHref, type RouteLine } from "@/config/site";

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
const tones: RouteLine[] = ["mentorship", "economy", "school", "circle"];

/** Bharat 2047 (D-023): heading requested by the owner, every other word from the blueprint. */
export function BharatSection() {
  return (
    <Section id="bharat-2047">
      <div className="rounded-card bg-surface p-6 shadow-float md:p-10 lg:p-12">
        <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-[1fr_1.2fr]">
          <div className="rise">
            <span
              aria-hidden
              className="mb-5 flex h-1.5 w-28 overflow-hidden rounded-full shadow-card"
            >
              <span className="flex-1 bg-accent" />
              <span className="flex-1 bg-primary" />
              <span className="flex-1 bg-growth" />
            </span>
            <h2 className="text-h1">{bharatHeading}</h2>
          </div>
          <p className="rise text-lead text-ink">{about.vision.intro[1]}</p>
        </div>
        <Scene3D
          name="bharat"
          sizes="(min-width: 1088px) 1024px, 100vw"
          controlClassName="right-0 -bottom-12 sm:right-2 sm:bottom-2"
          className="mx-auto mt-4 aspect-[16/10] max-w-5xl"
        />
        <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-6 sm:mt-6 sm:grid-cols-4 xl:grid-cols-8">
          {people.map((person, i) => (
            <li
              key={person}
              className="rise relative flex flex-col items-center gap-3 text-center"
            >
              {i < people.length - 1 ? (
                <ArrowRight
                  size={18}
                  strokeWidth={2}
                  aria-hidden
                  className="absolute top-5 -right-4 hidden text-edge xl:block"
                />
              ) : null}
              <IconBall
                icon={icons[i] ?? GraduationCap}
                line={tones[i % 4] ?? "school"}
              />
              <span className="text-small font-semibold text-ink">
                {person}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <ButtonLink href={ctaHref("Join SkillUp Circle")}>
            Join SkillUp Circle
          </ButtonLink>
          <ButtonLink href={ctaHref("Become a Mentor")} variant="secondary">
            Become a Mentor
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
