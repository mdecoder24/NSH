import { ArrowDown } from "lucide-react";
import type { CSSProperties } from "react";
import { about } from "@/content/about";
import { contact } from "@/content/contact";
import { mentorship } from "@/content/mentorship";
import { school } from "@/content/school";
import { skillEconomy } from "@/content/skill-economy";
import { skillupCircle } from "@/content/skillup-circle";
import { ActivityCarousel } from "@/components/gallery/ActivityCarousel";
import { PhotoWall } from "@/components/gallery/PhotoWall";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ArrowLink } from "@/components/sections/ArrowLink";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { audienceIcons } from "@/components/sections/audienceIcons";
import { BharatSection } from "@/components/sections/BharatSection";
import { CTABand } from "@/components/sections/CTABand";
import { EcosystemGraphic } from "@/components/sections/EcosystemGraphic";
import { PillarGrid } from "@/components/sections/PillarGrid";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Scene3D } from "@/components/three/Scene3D";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { photos } from "@/config/gallery";
import { bharatHeading, ctaHref } from "@/config/site";
import { getGallery } from "@/lib/gallery";
import { pageMetadata } from "@/lib/seo";
import { sentences } from "@/lib/sentences";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: about.intro.title,
  description: about.intro.intro[0] ?? "",
  path: "/",
});

const summaries = {
  school: school.hero.label,
  mentorship: mentorship.hero.label,
  circle: skillupCircle.hero.label,
  economy: skillEconomy.hero.title,
};

const pillarText = {
  school: [school.hero.title, school.hero.intro[1] ?? ""],
  mentorship: [mentorship.hero.title, mentorship.hero.intro[3] ?? ""],
  circle: [skillupCircle.hero.title, skillupCircle.hero.intro[0] ?? ""],
  economy: [skillEconomy.hero.intro[0] ?? "", skillEconomy.hero.intro[2] ?? ""],
};

export default async function HomePage() {
  const gallery = await getGallery();
  return (
    <>
      <Container className="grid items-center gap-x-8 gap-y-6 pt-10 md:pt-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <a
            href="#bharat-2047"
            className="lift-card mb-6 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-surface px-5 font-semibold text-ink"
          >
            <span aria-hidden className="flex gap-1">
              <span className="size-2.5 rounded-full bg-accent" />
              <span className="size-2.5 rounded-full bg-primary" />
              <span className="size-2.5 rounded-full bg-growth" />
            </span>
            {bharatHeading}
            <ArrowDown size={18} strokeWidth={2} aria-hidden />
          </a>
          <h1 className="text-h1">
            {sentences(about.intro.title).map((s, i) => (
              <span
                key={s}
                className="enter-line block"
                style={{ "--i": i } as CSSProperties}
              >
                {s}{" "}
              </span>
            ))}
          </h1>
          <p className="enter-up mt-7 max-w-xl text-lead text-ink">
            {about.intro.intro[0]}
          </p>
          <div className="enter-up mt-9 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={ctaHref("Partner With Us")}>
              Partner With Us
            </ButtonLink>
            <ButtonLink
              href={ctaHref("Join SkillUp Circle")}
              variant="secondary"
            >
              Join SkillUp Circle
            </ButtonLink>
          </div>
        </div>
        <Scene3D name="ecosystem" priority className="enter-scale" />
      </Container>
      <PhotoWall
        items={[
          photos.boardroom,
          photos.programming,
          photos.audience,
          photos.interaction,
          photos.auditorium,
        ]}
      />
      <BharatSection />

      <Section ruled>
        <h2 className="rise mb-12 max-w-4xl text-h2">{about.intro.intro[5]}</h2>
        <EcosystemGraphic summaries={summaries} />
      </Section>

      <Section ruled>
        <PillarGrid text={pillarText} />
      </Section>

      <Section ruled>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title="Our Activities & Impact" line="school" />
          <ArrowLink href="/activities">Activities</ArrowLink>
        </div>
        <ActivityCarousel items={gallery} label="Our Activities & Impact" />
      </Section>

      <Section ruled>
        <SectionHeading
          label={about.serve.label}
          title={about.serve.title}
          intro={about.serve.intro}
          line="school"
          className="mb-8"
        />
        <InfoGrid
          line="school"
          cards={about.serve.cards}
          icons={audienceIcons}
        />
      </Section>

      <CTABand
        content={contact.closing}
        line="school"
        buttons={["Contact Our Team", "Become a Mentor"]}
      />
    </>
  );
}
