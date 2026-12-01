import { ArrowRight } from "lucide-react";
import { about } from "@/content/about";
import { skillupCircle } from "@/content/skillup-circle";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { bharatHeading, ctaHref } from "@/config/site";

const people = (skillupCircle.idea.intro[0] ?? "")
  .split("→")
  .map((p) => p.trim());

/** Bharat 2047 (D-023): heading requested by the owner, every other word from the blueprint. */
export function BharatSection() {
  return (
    <Section id="bharat-2047">
      <h2 className="photo-text pb-2 text-display">{bharatHeading}</h2>
      <div className="mt-8 grid gap-x-16 gap-y-12 lg:mt-12 lg:grid-cols-2">
        <div>
          <p className="font-display text-h3 font-semibold text-ink">
            {about.vision.intro[1]}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={ctaHref("Join SkillUp Circle")}>
              Join SkillUp Circle
            </ButtonLink>
            <ButtonLink href={ctaHref("Become a Mentor")} variant="secondary">
              Become a Mentor
            </ButtonLink>
          </div>
        </div>
        <ul className="flex flex-wrap content-start items-center gap-x-3 gap-y-2 font-display text-h3 font-extrabold text-primary">
          {people.map((person, i) => (
            <li key={person} className="flex items-center gap-3">
              {person}
              {i < people.length - 1 ? (
                <ArrowRight
                  size={26}
                  strokeWidth={2.25}
                  aria-hidden
                  className="text-accent"
                />
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
