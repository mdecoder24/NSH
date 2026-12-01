import { about } from "@/content/about";
import { contact } from "@/content/contact";
import { mentorship } from "@/content/mentorship";
import { school } from "@/content/school";
import { skillEconomy } from "@/content/skill-economy";
import { skillupCircle } from "@/content/skillup-circle";
import { ActivityCarousel } from "@/components/gallery/ActivityCarousel";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ArrowLink } from "@/components/sections/ArrowLink";
import { BharatSection } from "@/components/sections/BharatSection";
import { CTABand } from "@/components/sections/CTABand";
import { PillarGrid } from "@/components/sections/PillarGrid";
import { RisingPillars } from "@/components/sections/RisingPillars";
import { RowList } from "@/components/sections/RowList";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ctaHref } from "@/config/site";
import { getGallery } from "@/lib/gallery";
import { pageMetadata } from "@/lib/seo";
import { sentences } from "@/lib/sentences";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: about.intro.title,
  description: about.intro.intro[0] ?? "",
  path: "/",
});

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
      <Container className="relative pt-12 lg:min-h-[46rem] lg:pt-16">
        <div className="relative lg:pointer-events-none lg:z-10">
          <h1 className="text-hero">
            {sentences(about.intro.title).map((s) => (
              <span key={s} className="block">
                {s}{" "}
              </span>
            ))}
          </h1>
          <p className="enter-up mt-6 max-w-md text-lead text-ink xl:max-w-lg">
            {about.intro.intro[0]}
          </p>
          <div className="enter-up mt-8 flex flex-col gap-3 sm:flex-row lg:pointer-events-auto lg:w-fit">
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
        <RisingPillars
          priority
          className="mt-12 lg:absolute lg:inset-x-6 lg:bottom-0 lg:mt-0"
        />
      </Container>

      <BharatSection />

      <Section ruled>
        <h2 className="rise mb-12 max-w-6xl text-h1 md:mb-16">
          {about.intro.intro[5]}
        </h2>
        <PillarGrid text={pillarText} />
      </Section>

      <section className="overflow-x-clip pb-16 md:pb-24">
        <Container className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title="Our Activities & Impact" line="school" />
          <ArrowLink href="/activities">Activities</ArrowLink>
        </Container>
        <ActivityCarousel items={gallery} label="Our Activities & Impact" />
      </section>

      <Section ruled>
        <SectionHeading
          label={about.serve.label}
          title={about.serve.title}
          intro={about.serve.intro}
          line="school"
          wide
          className="mb-10 md:mb-12"
        />
        <RowList cards={about.serve.cards} />
      </Section>

      <CTABand
        content={contact.closing}
        line="school"
        buttons={["Contact Our Team", "Become a Mentor"]}
      />
    </>
  );
}
