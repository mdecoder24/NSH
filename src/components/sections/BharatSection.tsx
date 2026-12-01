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
import { Photo } from "@/components/gallery/Photo";
import { photos } from "@/config/gallery";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { IconBadge } from "@/components/ui/IconBadge";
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
      <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-2">
        <Photo
          item={photos.classroom}
          sizes="(min-width: 1024px) 600px, 100vw"
          ratio="aspect-[3/2]"
        />
        <div className="rise">
          <span
            aria-hidden
            className="mb-5 flex h-1.5 w-28 overflow-hidden rounded-full"
          >
            <span className="flex-1 bg-accent" />
            <span className="flex-1 bg-primary" />
            <span className="flex-1 bg-growth" />
          </span>
          <h2 className="text-h1">{bharatHeading}</h2>
          <p className="mt-5 text-lead text-ink">{about.vision.intro[1]}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={ctaHref("Join SkillUp Circle")}>
              Join SkillUp Circle
            </ButtonLink>
            <ButtonLink href={ctaHref("Become a Mentor")} variant="secondary">
              Become a Mentor
            </ButtonLink>
          </div>
        </div>
      </div>
      <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 xl:grid-cols-8">
        {people.map((person, i) => (
          <li
            key={person}
            className="relative flex flex-col items-center gap-3 text-center"
          >
            {i < people.length - 1 ? (
              <span
                aria-hidden
                className="absolute top-6 left-[calc(50%+2rem)] hidden h-0.5 w-[calc(100%-3rem)] bg-line xl:block"
              />
            ) : null}
            <IconBadge
              icon={icons[i] ?? GraduationCap}
              line={tones[i % 4] ?? "school"}
            />
            <span className="text-small font-semibold text-ink">{person}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
