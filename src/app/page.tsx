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
import { Photo } from "@/components/gallery/Photo";
import { audienceIcons } from "@/components/sections/audienceIcons";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { InfoGrid } from "@/components/sections/InfoGrid";
import { photos } from "@/config/gallery";
import { SectionHeading } from "@/components/sections/SectionHeading";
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
  school: school.hero.label,
  mentorship: mentorship.hero.label,
  circle: skillupCircle.hero.label,
  economy: skillEconomy.hero.title,
};

export default async function HomePage() {
  const gallery = await getGallery();
  return (
    <>
      <Container className="grid items-center gap-x-14 gap-y-10 pt-10 pb-16 md:pt-16 md:pb-24 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="text-display">
            {sentences(about.intro.title).map((s) => (
              <span key={s} className="block">
                {s}{" "}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-lead text-ink">
            {about.intro.intro[0]}
          </p>
          <CtaButtons
            labels={["Partner With Us", "Join SkillUp Circle"]}
            className="mt-8"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Photo
            item={photos.audience}
            sizes="(min-width: 1024px) 560px, 100vw"
            ratio="aspect-[16/10]"
            priority
            className="col-span-2 rounded-panel"
          />
          <Photo
            item={photos.programming}
            sizes="(min-width: 1024px) 280px, 50vw"
            ratio="aspect-[4/3]"
            className="rounded-panel"
          />
          <Photo
            item={photos.boardroom}
            sizes="(min-width: 1024px) 280px, 50vw"
            ratio="aspect-[4/3]"
            className="rounded-panel"
          />
        </div>
      </Container>

      <Section ruled>
        <h2 className="mb-10 max-w-4xl text-h2">{about.intro.intro[5]}</h2>
        <PillarGrid text={pillarText} />
      </Section>

      <BharatSection />

      <Section ruled>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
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
          className="mb-10"
        />
        <InfoGrid
          cards={about.serve.cards}
          icons={audienceIcons}
          line="school"
          columns={3}
        />
      </Section>

      <div className="[&>section]:pt-0">
        <CTABand
          content={contact.closing}
          line="school"
          buttons={["Contact Our Team", "Become a Mentor"]}
        />
      </div>
    </>
  );
}
